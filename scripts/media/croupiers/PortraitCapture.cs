#if UNITY_EDITOR
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using PipAndSpin.Core.Bosses;
using PipAndSpin.Presentation.Localization;
using PipAndSpin.Presentation.Menu;
using PipAndSpin.Presentation.Table;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.TestTools;
using UnityEngine.UI;

/// <summary>
/// Retratos de la web: sienta a cada crupier en la mesa del juego (las dos ciegas, los trece jefes de la mesa y El
/// Diablo: <see cref="BossRoster.AllIds"/>, sin El Bóxer, que es secreto), sin marcador, monedero, bocadillo ni rótulo,
/// y guarda su retrato a 1× (136×96 px de arte: la lámpara, el crupier y la barra con el barman detrás) en
/// PORTRAIT_OUT/&lt;nombre&gt;.png. Se lanza solo desde scripts/media/capture-croupiers.sh, en un clon temporal del
/// proyecto: nunca en el de verdad.
/// </summary>
public class PortraitCapture
{
    private const int Width = 1920;
    private const int Height = 1080;

    /// <summary>La escena del juego mide 384×216: a 1920×1080, cada píxel de arte es un bloque de 5×5.</summary>
    private const int Scale = 5;

    /// <summary>El recorte, en píxeles de arte desde arriba a la izquierda: el crupier centrado bajo su lámpara.</summary>
    private static readonly RectInt Crop = new RectInt(124, 0, 136, 96);

    /// <summary>Solo el crupier, para elegir el fotograma: el que más se parece al resto (sin parpadeo ni gesto a medias).</summary>
    private static readonly RectInt Sitter = new RectInt(30, 18, 76, 72);

    private const int Settle = 45;
    private const int Samples = 30;

    private static readonly Dictionary<string, string> FileNames = new Dictionary<string, string>
    {
        ["blind_banker"] = "blind-banker",
        ["card_sharp"] = "cardsharp",
        ["black_widow"] = "black-widow",
        ["lady_in_red"] = "lady-in-red",
        ["bruiser"] = "brute",
        ["teetotaler"] = "teetotaler",
        ["trickster"] = "shell-man",
        ["notary"] = "notary",
        ["black_knight"] = "black-knight",
        ["tailor"] = "tailor",
        ["devil"] = "devil",
    };

    private static string Out => Environment.GetEnvironmentVariable("PORTRAIT_OUT") ?? "/tmp/portraits";

    private static IEnumerator Frames(int count)
    {
        for (int i = 0; i < count; i++)
        {
            yield return null;
        }
    }

    private static void Hide(GameObject target)
    {
        if (target == null)
        {
            return;
        }

        foreach (Graphic graphic in target.GetComponentsInChildren<Graphic>(true))
        {
            graphic.enabled = false;
        }
    }

    [UnityTest]
    public IEnumerator Croupiers()
    {
        Loc.Set(Language.English);
        typeof(SceneFlow).GetField("_pending", BindingFlags.Static | BindingFlags.NonPublic).SetValue(null, null);
        yield return EditorSceneManager.LoadSceneAsyncInPlayMode(
            "Assets/_Project/Scenes/Sandbox_ScoreSequence.unity",
            new LoadSceneParameters(LoadSceneMode.Single));
        yield return Frames(10);

        // Una cámara que pinta toda la interfaz en una textura de 1920×1080, solo cuando se le pide.
        var go = new GameObject("PortraitCamera");
        Camera camera = go.AddComponent<Camera>();
        camera.clearFlags = CameraClearFlags.SolidColor;
        camera.backgroundColor = Color.black;
        camera.orthographic = true;
        var target = new RenderTexture(Width, Height, 24);
        camera.targetTexture = target;
        camera.enabled = false;
        Scene scene = SceneManager.GetActiveScene();
        foreach (Canvas canvas in UnityEngine.Object.FindObjectsByType<Canvas>(FindObjectsSortMode.None).Where(c => c.gameObject.scene == scene))
        {
            if (canvas != null && canvas.isRootCanvas)
            {
                canvas.renderMode = RenderMode.ScreenSpaceCamera;
                canvas.worldCamera = camera;
                canvas.planeDistance = 10f;
            }
        }

        var readback = new Texture2D(Width, Height, TextureFormat.RGB24, false);
        Time.captureFramerate = 30;
        yield return Frames(30);

        // Fuera el marcador, el monedero, el bocadillo y el rótulo del rival: solo el crupier en su sitio.
        var dealer = UnityEngine.Object.FindFirstObjectByType<DealerView>();
        foreach (string name in new[] { "MoneyPlaque", "Money", "Scoreboard", "DealerBubble" })
        {
            Hide(GameObject.Find(name));
        }

        const BindingFlags Any = BindingFlags.Instance | BindingFlags.NonPublic | BindingFlags.Public;
        Hide((typeof(DealerView).GetField("_titlePlaque", Any).GetValue(dealer) as Component)?.gameObject);
        Hide((typeof(DealerView).GetField("_title", Any).GetValue(dealer) as Component)?.gameObject);

        var rivals = new List<(RivalTier Tier, string Id, string Name)>
        {
            (RivalTier.SmallBlind, null, "small-blind"),
            (RivalTier.BigBlind, null, "big-blind"),
        };
        foreach (string id in BossRoster.AllIds)
        {
            rivals.Add((RivalTier.Boss, id, FileNames.TryGetValue(id, out string file) ? file : id.Replace('_', '-')));
        }

        Directory.CreateDirectory(Out);
        foreach (var rival in rivals)
        {
            dealer.SetAnger(0);
            dealer.SetRival(rival.Tier, rival.Id, announce: false);
            yield return Frames(Settle);
            var samples = new List<Color32[]>();
            for (int i = 0; i < Samples; i++)
            {
                yield return null;
                samples.Add(Grab(camera, target, readback));
            }

            Save(Medoid(samples), Path.Combine(Out, rival.Name + ".png"));
            Debug.Log($"PORTRAIT {rival.Name}");
        }

        Time.captureFramerate = 0;
    }

    /// <summary>El recorte a 1×: el centro de cada bloque de 5×5, con las filas de abajo arriba como las quiere Texture2D.</summary>
    private static Color32[] Grab(Camera camera, RenderTexture target, Texture2D readback)
    {
        Canvas.ForceUpdateCanvases();
        camera.Render();
        RenderTexture.active = target;
        readback.ReadPixels(new Rect(0, 0, Width, Height), 0, 0);
        readback.Apply(false);
        RenderTexture.active = null;
        Color32[] full = readback.GetPixels32();
        var art = new Color32[Crop.width * Crop.height];
        for (int y = 0; y < Crop.height; y++)
        {
            int sourceRow = Height - 1 - ((Crop.y + y) * Scale + Scale / 2);
            for (int x = 0; x < Crop.width; x++)
            {
                art[(Crop.height - 1 - y) * Crop.width + x] = full[sourceRow * Width + (Crop.x + x) * Scale + Scale / 2];
            }
        }

        return art;
    }

    private static Color32[] Medoid(List<Color32[]> samples)
    {
        int best = 0;
        long bestScore = long.MaxValue;
        for (int i = 0; i < samples.Count; i++)
        {
            long score = 0;
            for (int j = 0; j < samples.Count; j++)
            {
                score += Differences(samples[i], samples[j]);
            }

            if (score < bestScore)
            {
                bestScore = score;
                best = i;
            }
        }

        return samples[best];
    }

    private static int Differences(Color32[] a, Color32[] b)
    {
        int count = 0;
        for (int y = Sitter.y; y < Sitter.y + Sitter.height; y++)
        {
            int row = (Crop.height - 1 - y) * Crop.width;
            for (int x = Sitter.x; x < Sitter.x + Sitter.width; x++)
            {
                Color32 p = a[row + x];
                Color32 q = b[row + x];
                if (p.r != q.r || p.g != q.g || p.b != q.b)
                {
                    count++;
                }
            }
        }

        return count;
    }

    private static void Save(Color32[] art, string path)
    {
        var texture = new Texture2D(Crop.width, Crop.height, TextureFormat.RGB24, false);
        texture.SetPixels32(art);
        texture.Apply(false);
        File.WriteAllBytes(path, texture.EncodeToPNG());
        UnityEngine.Object.DestroyImmediate(texture);
    }
}
#endif
