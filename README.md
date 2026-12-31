# Baby Smash

A simple full-screen game for ages 0 to 5. Any key, click or tap pops up a random letter, number, shape, color or emoji, and a voice says its name. Numbers come with that many things to count, 14 animals make their own sound, and there is a small celebration about every 25 hits. There is no score and no way to lose.

**Play it:** https://khalidbashir07.github.io/baby-smash/

## Download the app

The apps work without internet. They are free and not signed with a paid certificate, so each system asks you to confirm the first time.

| | Download | First time you open it |
|---|---|---|
| Windows 10 or 11 | [Baby-Smash-Windows.exe](https://github.com/KhalidBashir07/baby-smash/releases/latest/download/Baby-Smash-Windows.exe) | Double-click it; there is nothing to install. If Windows says "Windows protected your PC", choose **More info**, then **Run anyway**. |
| Mac (Intel and Apple chips) | [Baby-Smash-Mac.dmg](https://github.com/KhalidBashir07/baby-smash/releases/latest/download/Baby-Smash-Mac.dmg) | Open it and drag Baby Smash to Applications. If the Mac blocks it, go to **System Settings > Privacy & Security** and choose **Open Anyway**. |
| Android 7 or newer | [Baby-Smash-Android.apk](https://github.com/KhalidBashir07/baby-smash/releases/latest/download/Baby-Smash-Android.apk) | Open the file on the phone and allow your browser to install apps when asked. |

On an iPhone or iPad, use the web page above.

## For grown-ups

- On the first page, choose what pops up, what you hear, and how long things stay on screen.
- **To leave the game:** hold Esc for two seconds, or on a phone hold the top-left corner for two seconds.
- A web page can't fully lock a device. On a phone, use Guided Access (iPhone) or app pinning (Android).
- On a computer, Chrome and Edge give the best protection against accidental exits.

## Run it yourself

Download the files and open `index.html`. There is nothing to install, and it works offline.

The app projects are in `apps`. The Windows and Mac apps are built on GitHub (Actions, "Build Windows and Mac apps"); the Android app is built with `apps/android/build.ps1`. All of them pack the same game files.

`voice-check.html` plays every spoken word and animal sound, for checking that they sound right.

## Credits

The emoji, font, sounds, voice and confetti come from free projects. See [CREDITS.txt](CREDITS.txt) and [assets/licenses](assets/licenses).
