# How to add things later

All content is in **src/data.js**. Save the file and the browser updates automatically.

| I want to add...        | Do this in src/data.js                                              |
|-------------------------|---------------------------------------------------------------------|
| My email / links        | Edit `profile` (email, github, linkedin)                            |
| My photo                | Put `photo.jpg` in `public/`, then set `photo: "photo.jpg"`         |
| My resume               | Save it as `public/resume.pdf` (the Resume button appears itself)   |
| A new project           | Copy one block in `projects` and edit it                            |
| Project screenshot      | Put the image in `public/projects/`, set `image: "projects/x.png"`  |
| GitHub / live demo link | Fill `github` and `demo` in that project (buttons appear)           |
| An internship / job     | Add an entry to `experience` (an Experience section appears)        |
| Certificates            | Add to `certificates` (the section appears)                         |
| Hackathon / awards      | Add to `achievements`                                               |
| Working contact form    | Create a free form at formspree.io, paste its URL in `formEndpoint` |

Publish changes with: `npm run deploy`

Project statuses: "Completed", "In progress", "Planned" (grey badge), or any text you like.
Project categories become the filter buttons automatically.
