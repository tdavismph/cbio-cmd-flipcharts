# CMD Care Group Flipcharts

Tablet flipcharts for the Care Group module on hypertension and diabetes prevention and management (Salvation Army and Impact Global Health Alliance demonstration, urban Ghana).

**Status:** draft for review, November 2026. Pictures not yet pre-tested; content not yet clinically reviewed. Not for use with neighbour groups.

- `index.html`: list of the two introductory lessons (A and B, for Leader Neighbors) and the twelve monthly group lessons.
- `review/`: picture review page for Lessons A, B and 5–12 (`review/index.html`, images in `review/pics/`), for checking.
- `lesson-a-*.html`, `lesson-b-*.html`, `lesson-NN-*.html`: one self-contained flipchart per lesson. Pictures, fonts and script are embedded, so each file works offline once opened.

Published with GitHub Pages from the `main` branch.

**Offline use.** `sw.js` stores `index.html` and all fourteen flipcharts on the tablet (about 23 MB) the first time the tablet has a connection, and refreshes them whenever it is online. It starts when any page of this site is opened, and the CMD Register also starts it. If a flipchart file is added or renamed, add it to the list in `sw.js` and raise `VERSION`.
