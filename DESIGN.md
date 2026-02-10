SMART OFFICE PROJECT - DESIGN NOTE
           The problem Thankyou! For this opportunity to take a task in ar artikate studio. I choose the Node.js path because it best fits the current office problem. Right now, the workflow is slow and risky because files are kept on paper or sharead without any security. Even though these are official documents used by staff,
           privacy and security are often missing.

           The Tech Stack For this project, I used Node.js and SQLite. I chose SQLite because it doesn't need a heavy, external database server. It stores all data in a single file, making it perfect for an offline office environment. The web interface I created allows for secure login and data storage without needing an internet connection.

           My Project Features
               Security (Unique ID): I implemented a login system so that only authorized staff can access the editor. This ensures that every document has a clear owner.

               Standardized Categories: I added a feature to categorize documents like Memos or Reports. This helps organize the office filing system and saves time.

               Duplicate Prevention: This is a vital feature that prevents users from saving different files with the exact same name. This stops version confusion and keeps the database clean.

               Voice Dictation: To solve the problem of slow manual typing, I integrated a voice-to-text feature. This allows staff to dictate their documents directly into the editor.
        
        Trade-offs I chose to use the Quill.js library for the text editor. This allowed me to focus my time on building the secure backend logic and the database connection rather than building a text editor from scratch.