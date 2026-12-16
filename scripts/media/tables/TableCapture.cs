#if UNITY_EDITOR
using System;
using System.Collections;
using System.IO;
using System.Reflection;
using NUnit.Framework;
using PipAndSpin.Core.Betting;
using PipAndSpin.Core.Modes;
using PipAndSpin.Core.Rounds;
using PipAndSpin.Core.Saves;
using PipAndSpin.Presentation.Game;
using PipAndSpin.Presentation.Localization;
using PipAndSpin.Presentation.Menu;
using PipAndSpin.Presentation.Persistence;
using PipAndSpin.Presentation.Scoring;
using PipAndSpin.Presentation.Table;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.InputSystem;
using UnityEngine.InputSystem.LowLevel;
using UnityEngine.SceneManagement;
using UnityEngine.TestTools;

/// <summary>
/// Pantallas de partida de la web, en los cinco idiomas: una mano de La casa (dados tirados, fichas puestas y la placa de
/// cobertura; el plano detalle de la bola con «E: ¡golpe!»; el crupier cabreado tras el golpe), la mesa de póker con sus
/// dados de doce caras y la Hardcore rechazando una suerte sencilla. Renderiza la mesa entera a 1920×1080 en una textura
/// (sin capturar la pantalla) y guarda cada una en SHOTS_OUT/&lt;nombre&gt;_&lt;idioma&gt;.png. Es la misma manera de
/// capturar que la de las capturas del juego (Screenshots/…/_herramienta), que la mesa solo saca en español. Se lanza solo
/// desde scripts/media/capture-tables.sh, en un clon temporal del proyecto: nunca en el de verdad.
/// </summary>
public class TableCapture
{
    private const BindingFlags Any = BindingFlags.Instance | BindingFlags.Static | BindingFlags.Public | BindingFlags.NonPublic;

    private static readonly (Language Language, string Code)[] Languages =
    {
        (Language.English, "en"),
        (Language.Spanish, "es"),
        (Language.Italian, "it"),
        (Language.German, "de"),
        (Language.French, "fr"),
    };

    /// <summary>La semilla de las mesas: la misma de las capturas del juego, para que salgan las mismas manos.</summary>
    private const ulong Seed = 2024UL;

    private static string Out => Environment.GetEnvironmentVariable("SHOTS_OUT") ?? "/tmp/table-shots";

    private RenderTexture _target;
    private Camera _camera;
    private Mouse _mouse;
    private Keyboard _keyboard;

    [UnitySetUp]
    public IEnumerator SetUp()
    {
        InputSystem.settings.backgroundBehavior = InputSettings.BackgroundBehavior.IgnoreFocus;
        InputSystem.settings.editorInputBehaviorInPlayMode = InputSettings.EditorInputBehaviorInPlayMode.AllDeviceInputAlwaysGoesToGameView;
        _mouse = Mouse.current ?? InputSystem.AddDevice<Mouse>();
        InputSystem.EnableDevice(_mouse);
        _keyboard = Keyboard.current ?? InputSystem.AddDevice<Keyboard>();
        InputSystem.EnableDevice(_keyboard);
        _target = new RenderTexture(1920, 1080, 24);
        if (!PlayerData.IsCreated(0))
        {
            PlayerData.CreateProfile(0, "Pip");
        }

        PlayerData.SelectProfile(0);
        Directory.CreateDirectory(Out);
        yield return null;
    }

    [UnityTest]
    [Timeout(3600000)]
    public IEnumerator Tables()
    {
        foreach ((Language language, string code) in Languages)
        {
            // La casa, a su ritmo: se tira, se apuesta, se gira, se golpea la mesa y se ve cómo acaba la mano.
            yield return LoadTable(RunModeCatalog.HouseId, language);
            TableGameController controller = Table;
            yield return WaitReal(0.6f);
            yield return Roll(controller);
            Place(controller, BetTarget.Red, BetTarget.SecondDozen, BetTarget.Straight(17));
            yield return WaitReal(0.7f);
            Shot($"house_bets_{code}");
            var wheel = UnityEngine.Object.FindFirstObjectByType<RouletteWheelView>();
            yield return Key(UnityEngine.InputSystem.Key.W);
            yield return Until(() => wheel.InFinalStretch, 25f);
            yield return WaitReal(0.15f);
            Shot($"house_slam_{code}");
            yield return Key(UnityEngine.InputSystem.Key.E);

            // El golpe le cabrea: «Otra y verás. Mult ×0,5». La mano se suma deprisa para que acabe con su bocadillo aún a la vista
            // (en algunos idiomas la frase es corta y se recoge antes); si se recogiera igual, la foto sale sin él.
            yield return Faster(controller);
            var dealer = UnityEngine.Object.FindFirstObjectByType<DealerView>();
            yield return Until(() => controller.Session.IsHandOver && !controller.Busy, 40f);
            yield return WaitReal(0.3f);
            if (!BubbleShowing(dealer))
            {
                Debug.Log($"SIN BOCADILLO house_anger_{code}");
            }

            Shot($"house_anger_{code}");

            // La de póker: los dados de doce caras en el tapete.
            yield return LoadTable(RunModeCatalog.PokerTableId, language);
            controller = Table;
            yield return Faster(controller);
            yield return Roll(controller);
            Place(controller, BetTarget.Red, BetTarget.SecondDozen, BetTarget.Straight(17));
            yield return WaitReal(0.7f);
            Shot($"poker_{code}");

            // La Hardcore: solo plenos; una ficha al rojo destella y la pista dice por qué.
            yield return LoadTable(RunModeCatalog.HardcoreId, language);
            controller = Table;
            yield return Faster(controller);
            yield return Roll(controller);
            Place(controller, BetTarget.Straight(17), BetTarget.Straight(5), BetTarget.Straight(23), BetTarget.Straight(32), BetTarget.Straight(0));
            yield return WaitReal(0.7f);
            Place(controller, BetTarget.Red);
            yield return WaitReal(0.25f);
            Shot($"hardcore_{code}");
        }
    }

    private static TableGameController Table => UnityEngine.Object.FindFirstObjectByType<TableGameController>();

    private static bool BubbleShowing(DealerView dealer)
    {
        object bubble = typeof(DealerView).GetField("_bubble", Any).GetValue(dealer);
        return bubble != null && (bool)bubble.GetType().GetProperty("IsShowing", Any).GetValue(bubble);
    }

    private IEnumerator LoadTable(string mode, Language language)
    {
        GameSettings.SetLanguage(language); // en las opciones del clon: la escena ya carga en él
        Loc.Set(language);
        RunSave save = new TableRun(Seed, mode: RunModeCatalog.CreateDefault().Get(mode)).ToSave();
        typeof(SceneFlow).GetField("_pending", BindingFlags.Static | BindingFlags.NonPublic).SetValue(null, new GameLaunch(0, save, 0));
        yield return EditorSceneManager.LoadSceneAsyncInPlayMode(
            $"Assets/_Project/Scenes/{SceneFlow.TableScene}.unity",
            new LoadSceneParameters(LoadSceneMode.Single));
        yield return WaitReal(2.2f);
        yield return MoveMouse(new Vector2(4f, 4f));
        Loc.Set(language);
        yield return null;
        Attach(UnityEngine.Object.FindFirstObjectByType<DealerView>());
        yield return null;
    }

    /// <summary>Una cámara que pinta toda la interfaz de la escena en la textura de 1920×1080.</summary>
    private void Attach(Component anyInCanvas)
    {
        Canvas canvas = anyInCanvas.GetComponentInParent<Canvas>().rootCanvas;
        if (_camera != null)
        {
            UnityEngine.Object.Destroy(_camera.gameObject);
        }

        _camera = new GameObject("ShotCamera").AddComponent<Camera>();
        _camera.clearFlags = CameraClearFlags.SolidColor;
        _camera.backgroundColor = Color.black;
        _camera.orthographic = true;
        _camera.targetTexture = _target;
        canvas.renderMode = RenderMode.ScreenSpaceCamera;
        canvas.worldCamera = _camera;
        canvas.planeDistance = 10f;
        if (EventSystem.current != null)
        {
            EventSystem.current.gameObject.SendMessage("OnApplicationFocus", true, SendMessageOptions.DontRequireReceiver);
        }
    }

    private void Shot(string name)
    {
        Canvas.ForceUpdateCanvases();
        _camera.Render();
        RenderTexture.active = _target;
        var texture = new Texture2D(_target.width, _target.height, TextureFormat.RGB24, false);
        texture.ReadPixels(new Rect(0, 0, _target.width, _target.height), 0, 0);
        texture.Apply();
        RenderTexture.active = null;
        File.WriteAllBytes(Path.Combine(Out, name + ".png"), texture.EncodeToPNG());
        UnityEngine.Object.Destroy(texture);
        Debug.Log($"SHOT {name}");
    }

    private static IEnumerator Faster(TableGameController controller)
    {
        var runner = (ScoreSequenceRunner)typeof(TableGameController).GetField("_runner", Any).GetValue(controller);
        runner.Pacing.SpeedMultiplier = 4f;
        yield return null;
    }

    private IEnumerator Roll(TableGameController controller)
    {
        TableSession session = controller.Session;
        yield return Until(() => !controller.Busy, 20f);
        yield return Key(UnityEngine.InputSystem.Key.Q);
        yield return Until(() => session.Hand != null && session.Hand.Phase == TableHandPhase.Betting && !controller.Busy, 20f);
        yield return WaitReal(0.4f);
    }

    private static void Place(TableGameController controller, params BetTarget[] targets)
    {
        MethodInfo click = typeof(TableGameController).GetMethod("OnCellClicked", Any);
        foreach (BetTarget target in targets)
        {
            click.Invoke(controller, new object[] { target, false });
        }
    }

    private static IEnumerator WaitReal(float seconds)
    {
        float end = Time.realtimeSinceStartup + seconds;
        while (Time.realtimeSinceStartup < end)
        {
            yield return null;
        }
    }

    private static IEnumerator Until(Func<bool> done, float seconds)
    {
        float end = Time.realtimeSinceStartup + seconds;
        while (Time.realtimeSinceStartup < end && !done())
        {
            yield return null;
        }
    }

    private IEnumerator MoveMouse(Vector2 position)
    {
        InputSystem.QueueStateEvent(_mouse, new MouseState { position = position });
        yield return null;
        yield return null;
    }

    private IEnumerator Key(Key key)
    {
        InputSystem.QueueStateEvent(_keyboard, new KeyboardState(key));
        yield return null;
        yield return null;
        InputSystem.QueueStateEvent(_keyboard, new KeyboardState());
        yield return null;
        yield return null;
    }
}
#endif
