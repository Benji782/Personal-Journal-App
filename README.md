This is a journaling app that utilizes frontend browser code and a lightweight Express server.

To run, an Express server must be initialized in the command line in order for data retrieval to work properly. If not, all data is lost on reload.

Functionality includes user input (title, content) and a topic selector. The project uses local ports and saves input data to a local JSON file located in ..server/logbook.json.

Future updates may migrate from vanilla JS to Electron, but currently unnessecary.

