Put a demo video per project here, named after its slug in src/data/profile.js, for example:

  killswitch.mp4
  panelkit.mp4
  taskorbit.mp4

Then add  video: "/videos/killswitch.mp4"  to that project in profile.js (and optionally
poster: "/videos/killswitch.jpg"). Videos only load when a project sets one, so there are no 404s.

The laptop mockup and project cards autoplay a muted loop. Give them a small silent clip with
preview: "/videos/<slug>-preview.mp4" so phones don't download the full video (see panelkit).

How panelkit's files were made from the 1080p original (39 MB -> 5.4 MB + 1.4 MB):
  ffmpeg -i in.mp4 -vf scale=1280:720 -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k panelkit.mp4
  ffmpeg -ss 21 -t 30 -i in.mp4 -vf scale=854:480 -c:v libx264 -preset veryfast -crf 30 -pix_fmt yuv420p -movflags +faststart -an panelkit-preview.mp4
  ffmpeg -ss 55 -i in.mp4 -frames:v 1 -vf scale=1280:720 -q:v 4 panelkit.jpg

Tips: screen-record at 1280x800 or 1920x1200 (16:10 fits the Mac frame), keep it 30-90 seconds,
export as H.264 .mp4 under ~15 MB. No video yet? The site shows a generated preview instead.
