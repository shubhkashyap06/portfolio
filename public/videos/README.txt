Put a demo video per project here, named after its slug in src/data/profile.js, for example:

  killswitch.mp4
  panelkit.mp4
  taskorbit.mp4

Then add  video: "/videos/killswitch.mp4"  to that project in profile.js (and optionally
poster: "/videos/killswitch.jpg"). Videos only load when a project sets one, so there are no 404s.

Tips: screen-record at 1280x800 or 1920x1200 (16:10 fits the Mac frame), keep it 30-90 seconds,
export as H.264 .mp4 under ~15 MB. No video yet? The site shows a generated preview instead.
