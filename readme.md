# Al Ruwad KBN – Nepal job-seeker front end

Static site (HTML/CSS/JS, no build step). Open `index.html` or upload the folder to any HTTPS host.

## What works now
- Homepage with the three Nepal quick-access cards, Nepali (default) / English switcher.
- Each card button goes to a real page: `careers.html`, `apply.html`, `interview.html`.
- Forms validate (required fields, CV type PDF/DOC/DOCX, size limit, honeypot spam trap).
- Nepal (Asia/Kathmandu) and UAE (Asia/Dubai) times are shown side by side for every slot.

## What is NOT working until a backend is connected
`assets/config.js` has `API_BASE: ""`. While empty, the pages say plainly that submission,
booking and tracking are inactive. Nothing is faked: no demo jobs, slots, links or confirmations.
No jobs are listed, so Careers shows the "no current openings" message.

## Backend contract (set `API_BASE` to its URL)
| Method | Path | Purpose |
|---|---|---|
| GET | `/jobs` | Published vacancies: `[{id,title,category,location,experience,education,salary,hours,vacancies,deadline,description,skills}]`. `category` ∈ hospitality, construction, cleaning, driving, security, technical, office, other |
| POST | `/applications` | multipart form (fields as in apply.html, file field `cv`). Return `{reference}`. Store CV in private storage |
| GET | `/applications/status?ref=&email=` | `{status}`; 404 if no match |
| GET | `/interview-slots` | Unbooked slots `[{id,start}]`, `start` as UTC ISO string |
| POST | `/interviews` | JSON `{reference,email,slot_id}`. Return 409 if the slot was taken (prevents double booking). Server creates the video link and sends emails |

Still needed on the server side: admin dashboard, authentication, email sending (from info.alruwadhr@gmail.com
via a transactional provider), video meeting creation (e.g. Zoom/Google Meet/Daily API), CORS for this site's domain.
