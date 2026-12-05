# Embertail — Known Issues and Limits

## Not tested on real hardware
The game was built and tested in a cloud machine with no graphics card and no screen, speakers or controller. So these were **not** checked:

| Item | Status | Risk |
|---|---|---|
| Frame rate on real devices | Not measured. The test machine draws in software at about 19 frames per second, which says nothing about a real phone or PC. The scene is light (under 200 draw calls, about 58,000 triangles), so 60 FPS is expected on normal devices, but it is not proven. | Medium |
| Real iPhone / Android | Only a phone-sized Chromium window with fake touch was tested. | Medium |
| Safari and Firefox | Not run. Only standard web features are used. | Low–medium |
| Game controller | Code follows the standard layout but no real pad was connected. | Medium |
| Sound and music | Made by code and never heard by a person. Volumes and how pleasant the tunes are need a listen. | Medium |
| Human play-testing | A robot proved every stage can be finished, and rules are tested, but nobody has played for fun and feel. Difficulty may need tuning. | Medium |

## Design limits
- Boss fights are not played by the robot from start to end; each boss rule is tested on its own.
- The robot fell a few times in 3-1, 4-1 and 4-2. Those spots (conveyor, ice with wind) are meant to be hard, but may feel too hard.
- Stage 4-1 is the longest by far (about twice the others).
- Collision uses boxes only. There are no slopes; hills are made of steps and raised blocks.
- Enemies do not jump between platforms.
- Save lives in one browser on one device. Clearing browser data deletes it. No cloud save.
- On touch screens sprint needs the stick pushed fully; there is no separate sprint button.
- The main script is one 623 kB file (170 kB compressed). The build tool prints a size note; it is not an error.
- Upright phones show a "rotate" message; the game plays in landscape only.
- No language options; English only.
