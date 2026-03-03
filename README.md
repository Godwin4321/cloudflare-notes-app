# 🚀 Cloudflare Notes App

## 📌 Project Overview

This project demonstrates a full-stack serverless application deployed
on **Cloudflare** using Infrastructure as Code (Terraform).

The application consists of:

-   **Frontend:** Cloudflare Pages (Static HTML + JavaScript)
-   **Backend:** Cloudflare Workers (Serverless API)
-   **Infrastructure Provisioning:** Terraform

The frontend communicates with the backend using real HTTP requests to
perform CRUD operations on notes stored in memory.

------------------------------------------------------------------------

## 🏗 Architecture

User Browser\
↓\
Cloudflare Pages (Frontend)\
↓ fetch()\
Cloudflare Worker (Backend API)\
↓\
In-memory Notes Array

------------------------------------------------------------------------

## 🔥 Backend API Endpoints

  Method   Endpoint     Description
  -------- ------------ ---------------
  GET      /notes       Get all notes
  POST     /notes       Create a note
  DELETE   /notes/:id   Delete a note

------------------------------------------------------------------------

## 🛠 Technologies Used

-   Cloudflare Workers
-   Cloudflare Pages
-   Terraform
-   JavaScript (ES Modules)
-   HTML

------------------------------------------------------------------------

## 🚀 Deployment Instructions

### 1️⃣ Backend Deployment (Terraform)

Navigate to the terraform directory:

``` bash
cd terraform
terraform init
terraform plan
terraform apply
```

This deploys the Cloudflare Worker.

------------------------------------------------------------------------

### 2️⃣ Frontend Deployment

Upload the contents of the `frontend/` folder to Cloudflare Pages.

------------------------------------------------------------------------

## 🧪 Testing

### Test backend with curl:

``` bash
curl https://<your-worker>.workers.dev/notes
```

### Create note:

``` bash
curl -X POST https://<your-worker>.workers.dev/notes   -H "Content-Type: application/json"   -d '{"text":"Learn Terraform"}'
```

------------------------------------------------------------------------

## 📂 Project Structure

    cloudflare-notes-app/
    │
    ├── terraform/
    │   ├── main.tf
    │   ├── variables.tf
    │
    ├── worker/
    │   └── index.js
    │
    ├── frontend/
    │   ├── index.html
    │   └── script.js
    │
    └── README.md

------------------------------------------------------------------------

## 🎯 Key Highlights

-   Infrastructure as Code using Terraform
-   Serverless backend deployment
-   Frontend-backend integration
-   CORS handled correctly
-   Production-ready cloud architecture

------------------------------------------------------------------------

## 📹 Demo

A Loom video demonstration explains: https://www.loom.com/share/4ca78f6a5c9a440bae9898bce0755643

-   Architecture
-   Terraform deployment
-   Backend API testing
-   Live frontend usage

------------------------------------------------------------------------

## 👨‍💻 Author

Godwin Jayakumar
