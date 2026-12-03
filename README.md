<div align="center">

# 🚀 StackPilot

### A trek-booking website that **updates itself** every time the code changes

*Three-Tier Application with Automated CI/CD · Docker · Jenkins · AWS · MySQL · Grafana*

<br>

![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Jenkins](https://img.shields.io/badge/Jenkins-CI%2FCD-D24939?style=for-the-badge&logo=jenkins&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-EC2-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-Webhooks-181717?style=for-the-badge&logo=github&logoColor=white)
![Grafana](https://img.shields.io/badge/Grafana-Monitoring-F46800?style=for-the-badge&logo=grafana&logoColor=white)

<br>

<img src="screenshots/09-website-home.gif" alt="ExploreWithUs website home page" width="85%">

</div>

---

## 📌 In One Sentence

**Push your code to GitHub, and a robot builds it, starts it and checks it on a cloud server in about 50 seconds. No manual work.**

---

## 🧒 What Is This? 

Imagine a restaurant where every time the chef changes a recipe, someone has to walk to the kitchen, stop the old dish, cook the new one, taste it and serve it. Slow, and easy to forget a step.

**StackPilot makes the kitchen automatic.** The developer only saves the change. Everything else happens by itself:

| Step | What happens | Everyday comparison |
|:---:|---|---|
| 1️⃣ | Developer saves new code on **GitHub** | Chef writes the new recipe in the shared cookbook |
| 2️⃣ | GitHub rings a **webhook** | A doorbell rings in the kitchen |
| 3️⃣ | **Jenkins** wakes up and follows its checklist | A kitchen assistant reads the steps |
| 4️⃣ | **Docker** packs and starts the app | Food is packed in a sealed lunchbox |
| 5️⃣ | A **health check** confirms the site works | Someone tastes the dish before serving |
| 6️⃣ | Visitors see the updated website | The customer is served |

The example app is **ExploreWithUs**, a website where people browse treks across Maharashtra and book a spot.

---

## ✨ Features

- 🥾 **Trek booking website**: browse treks, see difficulty, date and price, then book in a pop-up form
- 🗄️ **Real database**: every booking is stored permanently in MySQL
- 🤖 **Fully automated deployment**: GitHub → Jenkins → Docker, triggered by a single `git push`
- ✅ **Built-in health check**: a broken release is caught right after deploying
- 📦 **One command to run everything**: the app and database start together with Docker Compose
- 📊 **Live server monitoring**: a Grafana dashboard shows the server's health

---

## 🧱 How It Is Built: The Three Tiers

A **three-tier application** splits a website into three layers, like a shop.

| Tier | Shop comparison | In this project | Folder |
|---|---|---|---|
| **1. Presentation** | The shop window customers see | Web pages with trek cards and the booking form | `frontend/` |
| **2. Application** | The staff who take your order | Receives a booking, works out the total price, talks to the database | `backend/` |
| **3. Data** | The storage room and register | MySQL database `explorewithus` with tables `treks` and `bookings` | `database/` |

Why split it? Each layer can be fixed or improved without breaking the others, and the database can stay **private** (it is not opened to the internet).

---

## 🗺️ The Big Picture

```mermaid
flowchart LR
    Dev["👩‍💻 Developer<br/>git push"] --> GH["🐙 GitHub<br/>code storage"]
    GH -- "🔔 webhook" --> J["🤖 Jenkins<br/>port 8080"]

    subgraph EC2["☁️ AWS EC2 server"]
        J --> C1["1. Git Checkout"]
        C1 --> C2["2. Verify Docker Compose"]
        C2 --> C3["3. Build and Deploy"]
        C3 --> C4["4. Health Check"]
        C3 --> APP["🌐 App container<br/>port 80 to 5000"]
        APP --> DB[("🗄️ MySQL container<br/>private")]
        NE["📡 node-exporter<br/>port 9100"] --> G["📊 Grafana<br/>port 3000"]
    end

    User["🧑 Visitor"] --> APP
```

---

## 🧰 Tech Stack

| Purpose | Tool | Simple meaning |
|---|---|---|
| Cloud server | **AWS EC2** (Ubuntu) | A computer rented from Amazon, always on |
| Code storage | **GitHub** | An online locker for the code, with full history |
| Automation | **Jenkins** | The robot that follows the checklist |
| Packaging | **Docker** and **Docker Compose** | Sealed lunchboxes, started together by one sheet |
| Database | **MySQL 8.0** | The digital register of bookings |
| Monitoring | **Grafana** and **node-exporter** | A dashboard that shows the server's vital signs |

---

## 📁 Project Structure

```text
StackPilot-Three-Tier-CICD/
├── frontend/             # Tier 1: web pages (what visitors see)
├── backend/              # Tier 2: booking logic (includes initDb.js)
├── database/             # Tier 3: database setup files
├── Dockerfile            # Recipe to pack the app into a container
├── docker-compose.yml    # Starts the app + database together
├── Jenkinsfile           # The robot's checklist (the pipeline)
├── .env.example          # Template for your private settings
├── .dockerignore
├── .gitignore
└── screenshots           # Screenshots used in this README
```

---

## ⚡ Quick Start: Run It on Your Own Computer

No cloud needed. You only need **Docker**.

### 1. Install the requirements

- [Git](https://git-scm.com/downloads)
- [Docker](https://docs.docker.com/get-docker/) (Docker Desktop on Windows/Mac, Docker Engine on Linux) with **Docker Compose**

### 2. Download the project

```bash
git clone https://github.com/Avishkar5658/StackPilot-Three-Tier-CICD.git
cd StackPilot-Three-Tier-CICD
```

### 3. Add your private settings

The `.env` file holds passwords, so **it is never shared**. Create yours from the template:

```bash
cp .env.example .env
```

Then open `.env` and set your own values. Example:

```env
# Example only. Use the names found in .env.example
DB_HOST=db
DB_USER=root
DB_PASSWORD=choose_a_strong_password
DB_NAME=explorewithus
```

### 4. Start everything with one command

```bash
docker compose up -d --build
```

### 5. Open the website

Go to **http://localhost** in your browser. 🎉

> 💡 **Port 80 already in use?** In `docker-compose.yml` change `"80:5000"` to `"8081:5000"`, then open `http://localhost:8081`.

### 6. Check and stop

```bash
docker ps                   # you should see 2 containers running
docker compose logs -f      # watch what the app is saying
docker compose down         # stop everything
```

---

## 🖥️ See It in Action

<table>
<tr>
<td align="center" width="50%"><img src="screenshots/10-booking-form.png" alt="Booking form"><br><b>Fill in the booking form</b></td>
<td align="center" width="50%"><img src="screenshots/11-booking-confirmed.png" alt="Booking confirmed"><br><b>Booking confirmed instantly</b></td>
</tr>
</table>

<div align="center">
<img src="screenshots/12-database-record.png" alt="Booking saved in MySQL" width="85%">
<br><b>The booking is really saved in the MySQL database</b>
</div>

---

## 🤖 The Automatic Pipeline (CI/CD)

**CI/CD** means *automatically collecting, checking and publishing every code change*. The checklist lives in the `Jenkinsfile`.

<div align="center">
<img src="screenshots/08-pipeline-stages.png" alt="Jenkins pipeline stages all green" width="85%">
</div>

| Stage | In plain English | Time |
|---|---|---:|
| Declarative: Checkout SCM | Jenkins fetches the checklist | 1 s |
| Git Checkout | Download the newest code | 775 ms |
| Verify Docker Compose | Make sure the tool that starts containers exists | 385 ms |
| **Build and Deploy** | Pack the app and start the containers (the main work) | **39 s** |
| Health Check | Ask the site "are you alive?" | 350 ms |
| Declarative: Post Actions | Final clean-up and reporting | 138 ms |

**Total: about 50 seconds from `git push` to a live website.**

---

## ☁️ Use It in Your Own Project: Full CI/CD Setup on AWS

Want the automatic deployment for **your own** app? Follow these steps. You can reuse this repository's `Dockerfile`, `docker-compose.yml` and `Jenkinsfile` as a template: fork this repo, then swap in your own code.

### Step 1: Create the cloud server

1. In the AWS console, launch an **Ubuntu EC2 instance** (this project used region *ap-south-1, Mumbai*).
2. In its **Security Group**, allow these ports:

| Port | Used for | Who should reach it |
|:---:|---|---|
| 22 | SSH / Instance Connect (remote access) | Your IP only |
| 80 | The website | Everyone |
| 8080 | Jenkins | **Your IP only** |
| 3000 | Grafana dashboard | **Your IP only** |

<div align="center"><img src="screenshots/01-ec2-instance.png" alt="EC2 instance running" width="85%"></div>

### Step 2: Install Docker and Jenkins on the server

Connect with **EC2 Instance Connect**, then install:

- Docker Engine and the Compose plugin: <https://docs.docker.com/engine/install/ubuntu/>
- Jenkins: <https://www.jenkins.io/doc/book/installing/linux/>

### Step 3: Let Jenkins use Docker

Jenkins is a separate "user" on the server and is not allowed to control Docker at first. Give it a key:

```bash
sudo usermod -aG docker jenkins
sudo usermod -aG docker ubuntu
sudo systemctl restart docker
sudo systemctl restart jenkins
sudo -u jenkins docker ps      # should print a table with no "permission denied"
```

<div align="center"><img src="screenshots/02-docker-permission-fix.png" alt="Fixing the Docker permission error" width="85%"></div>

### Step 4: Create the Jenkins pipeline job

Open `http://<your-server-ip>:8080`, create a **Pipeline** job and set:

| Setting | Value |
|---|---|
| Definition | **Pipeline script from SCM** |
| SCM | **Git** |
| Repository URL | your GitHub repo URL (`https://github.com/<you>/<repo>.git`) |
| Credentials | none (for a public repo) |
| Branch Specifier | `*/main` |
| Script Path | `Jenkinsfile` |

<div align="center"><img src="screenshots/05-pipeline-from-scm.png" alt="Jenkins pipeline from SCM settings" width="85%"></div>

### Step 5: Ring the doorbell (GitHub webhook)

1. **GitHub:** repo → **Settings → Webhooks → Add webhook**
   - Payload URL: `http://<your-server-ip>:8080/github-webhook/`
   - Content type: `application/json`
   - Event: **Just the push event**
2. **Jenkins:** job → **Configure → Triggers** → tick **GitHub hook trigger for GITScm polling** → **Save**

<table>
<tr>
<td align="center" width="50%"><img src="screenshots/07-github-webhook.png" alt="GitHub webhook"><br><b>GitHub webhook ✅</b></td>
<td align="center" width="50%"><img src="screenshots/06-jenkins-trigger.png" alt="Jenkins trigger"><br><b>Jenkins trigger ticked ✅</b></td>
</tr>
</table>

### Step 6: Test the magic ✨

Change any file, then:

```bash
git add .
git commit -m "My first automatic deployment"
git push
```

Watch Jenkins start a build by itself. In about a minute, refresh your website at `http://<your-server-ip>` and your change is live.

<div align="center"><img src="screenshots/04-jenkins-dashboard.png" alt="Jenkins dashboard with a green build" width="85%"></div>

---

## 🔎 Check That the Data Is Really Saved

```bash
docker ps                                          # app + database are running
docker exec -it explorewithus-db mysql -u root -p  # enter the DB password from .env
```

Inside MySQL:

```sql
SHOW DATABASES;
USE explorewithus;
SHOW TABLES;                 -- bookings, treks
SELECT * FROM bookings;      -- your test booking appears here
```

---

## 📊 Monitoring: Watch the Server's Health

Deploying is not the end of the job: someone has to know the server stays healthy. Two small tools do this:

- **node-exporter** (port `9100`): measures the server and publishes the numbers
- **Grafana** (port `3000`): turns the numbers into an easy dashboard at `http://<your-server-ip>:3000`

<div align="center"><img src="screenshots/13-grafana-dashboard.png" alt="Grafana EC2 Server Monitoring dashboard" width="85%"></div>

---

## 🛠️ Troubleshooting

| Problem | Likely reason | Fix |
|---|---|---|
| `permission denied` when running Docker | The user is not in the `docker` group | Run the commands in **Step 3**, then log in again |
| Jenkins build does not start after `git push` | Webhook or trigger missing | Check **GitHub → Webhooks → Recent Deliveries** and that the Jenkins trigger box is ticked |
| Website or Jenkins page will not open | Port blocked | Allow the port in the EC2 **Security Group** (80, 8080, 3000) |
| App cannot reach the database | Database still starting | Wait a few seconds, then `docker compose logs` |
| `port is already allocated` | Another program uses port 80 | Change the left number in `"80:5000"` |

---

## 🔐 Security Notes

This is a learning project. Before using the idea for something real:

- [ ] **Never commit `.env`.** Keep it in `.gitignore` and share only `.env.example`. Store secrets in **Jenkins Credentials**.
- [ ] **Do not run `chmod 777 /var/run/docker.sock`.** Adding the user to the `docker` group (Step 3) is enough.
- [ ] Open Jenkins (8080), Grafana (3000) and SSH (22) **only to your own IP**.
- [ ] Use **HTTPS** and a domain name instead of a plain IP address.
- [ ] Use strong passwords for MySQL, Jenkins and Grafana.

---

## 🗺️ Roadmap

- [x] Three-tier app with Docker Compose
- [x] Jenkins pipeline with GitHub webhook
- [x] Automatic health check after deploy
- [x] Grafana monitoring dashboard
- [ ] Automated tests as a pipeline stage
- [ ] HTTPS with a domain name
- [ ] Database volume and backups
- [ ] Build failure alerts (email or Slack)
- [ ] Named gauges and alerts on the Grafana dashboard

---

<details>
<summary><b>📖 Glossary: tech words in simple language (click to open)</b></summary>

<br>

| Word | Meaning |
|---|---|
| **Cloud / EC2** | Renting a computer from Amazon that stays on 24/7 |
| **Repository (repo)** | A project folder stored on GitHub |
| **Commit / Push** | Saving a change / uploading it to GitHub |
| **Webhook** | A doorbell: GitHub tells Jenkins "new code arrived" |
| **Jenkins** | The robot assistant that runs a checklist |
| **Pipeline / Jenkinsfile** | The checklist, and the file that contains it |
| **CI (Continuous Integration)** | Automatically collecting and checking every code change |
| **CD (Continuous Deployment)** | Automatically putting the checked change live |
| **Docker / Container** | A sealed lunchbox that runs the app the same way everywhere |
| **Docker Compose** | One instruction sheet that starts several containers together |
| **MySQL** | The database where bookings are written down |
| **Health check** | A quick "are you alive?" test after deploying |
| **Security Group** | The cloud server's door list: which ports may be used and by whom |
| **Monitoring** | Watching a server's vital signs, like a heart-rate monitor |

</details>

---

## 🤝 Use, Fork and Improve

1. ⭐ **Star** this repo if it helped you
2. 🍴 **Fork** it and replace the trek site with your own app
3. 🐛 Found a problem or have an idea? Open an **Issue**

---

<div align="center">

### 👨‍💻 Built by Avishkar Thorave

AI & Data Science graduate · Cloud Computing and DevOps enthusiast · Pune, India

[![GitHub](https://img.shields.io/badge/GitHub-Avishkar5658-181717?style=for-the-badge&logo=github)](https://github.com/Avishkar5658)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Avishkar%20Thorave-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/avishkar-thorve-a77a8b2a1)

*Made with ☕, Docker and a lot of green builds.*

</div>
