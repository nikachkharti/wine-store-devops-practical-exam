# DevOps Essentials — ონლაინ პრაქტიკული გამოცდის ინსტრუქცია სტუდენტებისთვის

## პროექტი: Wine Store Application — Frontend + API + Database

**სტუდენტის სახელი და გვარი:** ___________________________  
**თარიღი:** ___________________________  
**ქულა:** _____ / 50  
**დრო:** 120 წუთი

---

# 0. გამოცდის მთავარი იდეა

ამ გამოცდაში თქვენ მუშაობთ როგორც Junior DevOps Engineer.

თქვენ გეძლევათ პატარა აპლიკაცია — **Wine Store Application**. აპლიკაცია შედგება სამი დაკავშირებული ნაწილისგან:

```text
Frontend  --->  API  --->  Database
```

ეს ნიშნავს:

1. **Frontend** არის ვებ გვერდი, რომელსაც მომხმარებელი ხსნის ბრაუზერში.
2. **API** იღებს მოთხოვნებს frontend-იდან და აბრუნებს მონაცემებს.
3. **Database** ინახავს ღვინოების და შეკვეთების მონაცემებს.

თქვენი მიზანი არ არის ახალი აპლიკაციის დაწერა. თქვენი მიზანია DevOps პროცესი:

- Git branch-თან მუშაობა
- Dockerfile-ების შექმნა
- Docker Compose-ით რამდენიმე სერვისის ერთად გაშვება
- GitLab CI/CD pipeline-ის შექმნა
- შედეგის შემოწმება და screenshots-ით დადასტურება

---

# 1. ძალიან მნიშვნელოვანი წესი

ყველა ცვლილება უნდა გააკეთოთ მხოლოდ **test branch-ზე**.

არ იმუშაოთ პირდაპირ `main` branch-ზე.

სწორი მიმართულება:

```text
main branch  — არ ვეხებით

test branch  — აქ ვაკეთებთ ყველაფერს
```

რატომ?

რეალურ კომპანიებში production/main branch-ზე პირდაპირ მუშაობა ცუდი პრაქტიკაა. ცვლილებები ჯერ კეთდება test/develop/feature branch-ზე, შემდეგ მოწმდება და მხოლოდ ამის შემდეგ გადადის მთავარ branch-ზე.

---

# 2. გამოცდის რუკა — რას აკეთებთ ნაბიჯ-ნაბიჯ

ქვემოთ არის მთელი პრაქტიკული გამოცდის გზა:

```text
1. ჩამოტვირთე და გახსენი პროექტი
2. გახსენი terminal / VS Code terminal
3. შექმენი Git repository
4. შექმენი test branch
5. გააკეთე frontend ცვლილებები
6. დაამატე ერთი ახალი ღვინო database seed ფაილში
7. შექმენი api/Dockerfile
8. შექმენი frontend/Dockerfile
9. შექმენი docker-compose.yml
10. გაუშვი აპლიკაცია Docker Compose-ით
11. შეამოწმე ბრაუზერში frontend და API
12. შექმენი .gitlab-ci.yml
13. ატვირთე test branch GitLab-ზე
14. გადაიღე screenshots
15. ჩააბარე GitLab link და screenshots
```

---

# 3. რა ფაილები გაქვთ დასაწყისში

პროექტის საწყისი სტრუქტურა არის ასეთი:

```text
wine-store/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── api/
│   ├── package.json
│   ├── db.js
│   └── server.js
├── db/
│   └── init.sql
└── README.md
```

ამ ფაილებს გამოცდის დროს თქვენ თვითონ შექმნით:

```text
frontend/Dockerfile
api/Dockerfile
docker-compose.yml
.gitlab-ci.yml
```

---

# 4. აპლიკაციის ნაწილების მარტივი ახსნა

## 4.1 frontend

`frontend` ფოლდერში არის ვებ გვერდი:

```text
index.html  — გვერდის სტრუქტურა
style.css   — დიზაინი
app.js      — JavaScript ლოგიკა
```

frontend ბრაუზერში გაიხსნება აქ:

```text
http://localhost:8080
```

## 4.2 API

`api` ფოლდერში არის backend:

```text
server.js       — Express API სერვერი
package.json    — Node.js dependency-ები
db.js           — database connection
```

API იმუშავებს აქ:

```text
http://localhost:3000
```

საკონტროლო მისამართი:

```text
http://localhost:3000/health
```

ღვინოების სიის მისამართი:

```text
http://localhost:3000/api/wines
```

## 4.3 database

`db/init.sql` ქმნის ცხრილებს და ამატებს საწყის ღვინოებს.

database პირდაპირ ბრაუზერში არ იხსნება. მასთან კავშირი აქვს API-ს.

---

# 5. სანამ დაიწყებთ — შეამოწმეთ პროგრამები

Terminal-ში გაუშვით:

```bash
git --version
```

```bash
docker --version
```

```bash
docker compose version
```

თუ რომელიმე ბრძანება არ მუშაობს, ნიშნავს რომ Git ან Docker არ არის სწორად დაყენებული.

---

# 6. პროექტის გახსნა

გახსენით პროექტის ფოლდერი VS Code-ში ან terminal-ში.

მაგალითად:

```bash
cd Downloads/wine-store
```

შეამოწმეთ ფაილები:

```bash
ls
```

უნდა დაინახოთ:

```text
frontend
api
db
README.md
```

Windows PowerShell-ში თუ `ls` მუშაობს, შეგიძლიათ იგივე გამოიყენოთ. თუ გინდათ, შეგიძლიათ გამოიყენოთ:

```powershell
dir
```

---

# 7. დავალება 1 — Git repository და test branch

**ქულა: 8**

## მიზანი

პროექტი უნდა ჩასვათ Git-ში და იმუშაოთ მხოლოდ `test` branch-ზე.

## ნაბიჯები

პროექტის root ფოლდერში გაუშვით:

```bash
git init
```

ეს ქმნის Git repository-ს.

შემდეგ შექმენით და გადადით `test` branch-ზე:

```bash
git checkout -b test
```

შეამოწმეთ branch:

```bash
git branch
```

სწორი შედეგი იქნება დაახლოებით ასეთი:

```text
* test
```

ვარსკვლავი `*` ნიშნავს, რომ ახლა ხართ ამ branch-ზე.

დაამატეთ ფაილები:

```bash
git add .
```

შექმენით პირველი commit:

```bash
git commit -m "initial wine store app"
```

შეამოწმეთ მდგომარეობა:

```bash
git status
```

შეამოწმეთ commit history:

```bash
git log --oneline --decorate -5
```

## GitLab-ზე ატვირთვა

GitLab-ზე შექმენით ახალი ცარიელი project/repository.

შემდეგ დააკავშირეთ local repository GitLab repository-სთან:

```bash
git remote add origin YOUR_GITLAB_REPOSITORY_URL
```

მაგალითი:

```bash
git remote add origin git@gitlab.com:username/wine-store.git
```

ან HTTPS ვარიანტი:

```bash
git remote add origin https://gitlab.com/username/wine-store.git
```

ატვირთეთ მხოლოდ `test` branch:

```bash
git push -u origin test
```

## რას აბარებთ ამ დავალებაში

Screenshot ან terminal output:

```bash
git branch
git status
git log --oneline --decorate -5
```

---

# 8. დავალება 2 — frontend ცვლილება test branch-ისთვის

**ქულა: 6**

## მიზანი

ვებ გვერდზე გამოჩნდეს, რომ აპლიკაცია არის `test` branch-ის ვერსია.

გახსენით ფაილი:

```text
frontend/index.html
```

იპოვეთ:

```html
<span id="branch">main</span>
```

შეცვალეთ ასე:

```html
<span id="branch">test</span>
```

იპოვეთ:

```html
<span id="environment">local</span>
```

შეცვალეთ ასე:

```html
<span id="environment">docker-compose</span>
```

ასევე სათაური შეცვალეთ:

```text
Tbilisi Wine Store
```

ახალი ტექსტი:

```text
Tbilisi Wine Store - Test Branch
```

შეინახეთ ფაილი.

შემდეგ გაუშვით:

```bash
git status
```

დაამატეთ ცვლილება:

```bash
git add frontend/index.html
```

commit:

```bash
git commit -m "update frontend for test branch"
```

შეამოწმეთ ბოლო ცვლილება:

```bash
git diff HEAD~1 HEAD
```

---

# 9. დავალება 3 — database seed-ში ახალი ღვინის დამატება

**ქულა: 5**

## მიზანი

database-ის საწყის მონაცემებში დაამატოთ ახალი ღვინო.

გახსენით:

```text
db/init.sql
```

იპოვეთ ადგილი, სადაც წერია:

```sql
INSERT INTO wines (name, type, region, price) VALUES
```

დაამატეთ ახალი ღვინო:

```text
Name: Khvanchkara Special
Type: Red Semi-Sweet
Region: Racha
Price: 55.00
```

SQL row-ის ფორმატი ასეთია:

```sql
('Wine Name', 'Wine Type', 'Region', 25.00)
```

მაგალითად, ახალი row უნდა ჰგავდეს ამას:

```sql
('Khvanchkara Special', 'Red Semi-Sweet', 'Racha', 55.00)
```

ყურადღება მიაქციეთ მძიმეებს და წერტილ-მძიმეს:

```sql
('Saperavi Classic', 'Red', 'Kakheti', 28.00),
('Khvanchkara Special', 'Red Semi-Sweet', 'Racha', 55.00);
```

ბოლო row მთავრდება `;` ნიშნით.

commit:

```bash
git add db/init.sql
git commit -m "add khvanchkara wine"
```

შეამოწმეთ:

```bash
git diff HEAD~1 HEAD
```

---

# 10. დავალება 4 — backend Dockerfile

**ქულა: 6**

## მიზანი

API უნდა ჩავსვათ Docker image-ში.

შექმენით ფაილი:

```text
api/Dockerfile
```

## რას აკეთებს backend Dockerfile

API არის Node.js აპლიკაცია. ამიტომ ვიყენებთ Node.js image-ს.

სანიმუშო სტრუქტურა:

```Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package.json ./

RUN npm install --omit=dev

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

## ხაზების ახსნა

```Dockerfile
FROM node:20-alpine
```

Docker image დაიწყება Node.js-ის პატარა Alpine ვერსიიდან.

```Dockerfile
WORKDIR /app
```

container-ის შიგნით სამუშაო ფოლდერი იქნება `/app`.

```Dockerfile
COPY package.json ./
```

ჯერ ვაკოპირებთ `package.json`-ს, რადგან dependency-ები აქ წერია.

```Dockerfile
RUN npm install --omit=dev
```

აყენებს საჭირო Node.js package-ებს.

```Dockerfile
COPY . .
```

აკოპირებს API-ის დანარჩენ ფაილებს container-ში.

```Dockerfile
EXPOSE 3000
```

აჩვენებს, რომ API იყენებს 3000 port-ს.

```Dockerfile
CMD ["npm", "start"]
```

container-ის გაშვებისას დაიწყება API.

## შემოწმება

root ფოლდერიდან გაუშვით:

```bash
docker build -t wine-store-api:test ./api
```

თუ build დასრულდა error-ის გარეშე, backend image სწორად აიწყო.

---

# 11. დავალება 5 — frontend Dockerfile

**ქულა: 5**

## მიზანი

frontend უნდა გაეშვას nginx container-ში.

შექმენით ფაილი:

```text
frontend/Dockerfile
```

Frontend არის static website, ამიტომ nginx საკმარისია.

სანიმუშო სტრუქტურა:

```Dockerfile
FROM nginx:alpine

COPY index.html /usr/share/nginx/html/index.html
COPY style.css /usr/share/nginx/html/style.css
COPY app.js /usr/share/nginx/html/app.js

EXPOSE 80
```

## ხაზების ახსნა

```Dockerfile
FROM nginx:alpine
```

ვიყენებთ nginx-ის პატარა ვერსიას.

```Dockerfile
COPY index.html /usr/share/nginx/html/index.html
```

HTML ფაილი გადადის nginx-ის default web folder-ში.

```Dockerfile
COPY style.css /usr/share/nginx/html/style.css
```

CSS ფაილი გადადის იმავე web folder-ში.

```Dockerfile
COPY app.js /usr/share/nginx/html/app.js
```

JavaScript ფაილი გადადის იმავე web folder-ში.

```Dockerfile
EXPOSE 80
```

container-ის შიგნით nginx მუშაობს 80 port-ზე.

## შემოწმება

root ფოლდერიდან გაუშვით:

```bash
docker build -t wine-store-frontend:test ./frontend
```

თუ build დასრულდა error-ის გარეშე, frontend image სწორად აიწყო.

---

# 12. დავალება 6 — docker-compose.yml

**ქულა: 10**

## მიზანი

სამივე ნაწილი ერთად უნდა გაეშვას ერთი ბრძანებით:

```text
db + api + frontend
```

root ფოლდერში შექმენით:

```text
docker-compose.yml
```

## ძირითადი ლოგიკა

```text
frontend მუშაობს 8080 port-ზე
api მუშაობს 3000 port-ზე
db მუშაობს 5432 port-ზე container network-ში
```

კავშირი:

```text
Browser -> Frontend -> API -> Database
```

## ძალიან მნიშვნელოვანი

API container-იდან database-ს უნდა დაუკავშირდეს service name-ით:

```text
DB_HOST=db
```

არ დაწეროთ:

```text
DB_HOST=localhost
```

რატომ?

Docker Compose-ში container-ები ერთმანეთს პოულობენ service name-ით. ამ შემთხვევაში database service-ს ჰქვია `db`, ამიტომ API-სთვის database host არის `db`.

## docker-compose.yml-ის მაგალითი

```yaml
services:
  db:
    image: postgres:16-alpine
    container_name: wine-store-db
    environment:
      POSTGRES_DB: winestore
      POSTGRES_USER: wineuser
      POSTGRES_PASSWORD: winepass
    volumes:
      - wine_db_data:/var/lib/postgresql/data
      - ./db/init.sql:/docker-entrypoint-initdb.d/init.sql:ro
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U wineuser -d winestore"]
      interval: 10s
      timeout: 5s
      retries: 5
    restart: unless-stopped

  api:
    build: ./api
    container_name: wine-store-api
    environment:
      DB_HOST: db
      DB_PORT: 5432
      DB_NAME: winestore
      DB_USER: wineuser
      DB_PASSWORD: winepass
      PORT: 3000
    ports:
      - "3000:3000"
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  frontend:
    build: ./frontend
    container_name: wine-store-frontend
    ports:
      - "8080:80"
    depends_on:
      - api
    restart: unless-stopped

volumes:
  wine_db_data:
```

## compose ფაილის მთავარი ნაწილების ახსნა

```yaml
services:
```

აქ იწყება container-ების აღწერა.

```yaml
db:
```

ეს არის database service.

```yaml
api:
```

ეს არის backend service.

```yaml
frontend:
```

ეს არის ვებ გვერდის service.

```yaml
ports:
  - "8080:80"
```

ეს ნიშნავს: თქვენს კომპიუტერზე port 8080 გადავა container-ის 80 port-ზე.

```yaml
volumes:
  - ./db/init.sql:/docker-entrypoint-initdb.d/init.sql:ro
```

ეს ნიშნავს: PostgreSQL პირველად გაშვებისას წაიკითხავს `init.sql` ფაილს და შექმნის ცხრილებს.

## გაშვება

root ფოლდერიდან:

```bash
docker compose up -d --build
```

შეამოწმეთ container-ები:

```bash
docker compose ps
```

ლოგები:

```bash
docker compose logs
```

---

# 13. აპლიკაციის შემოწმება

## 13.1 frontend

ბრაუზერში გახსენით:

```text
http://localhost:8080
```

უნდა გამოჩნდეს Wine Store გვერდი.

## 13.2 API health

ბრაუზერში გახსენით:

```text
http://localhost:3000/health
```

სწორი პასუხი იქნება დაახლოებით ასეთი:

```json
{
  "status": "OK",
  "service": "wine-store-api",
  "database": "connected"
}
```

## 13.3 Wines API

ბრაუზერში გახსენით:

```text
http://localhost:3000/api/wines
```

უნდა გამოჩნდეს wine list JSON ფორმატში.

## 13.4 Order test

frontend-ზე ჩაწერეთ:

```text
Customer name: Test Student
Wine ID: 1
```

დააჭირეთ Create Order-ს.

უნდა მიიღოთ მსგავსი პასუხი:

```text
Order created with ID: 1
```

ეს ნიშნავს, რომ კავშირი მუშაობს:

```text
frontend -> api -> database
```

---

# 14. ხშირი შეცდომები და გამოსწორება

## 14.1 API database-ს ვერ უკავშირდება

შეამოწმეთ ლოგები:

```bash
docker compose logs api
```

```bash
docker compose logs db
```

შეამოწმეთ `docker-compose.yml` ფაილში:

```yaml
DB_HOST: db
```

თუ წერია `localhost`, შეცვალეთ `db`-ით.

## 14.2 ახალი ღვინო არ ჩანს

თუ `init.sql` შეცვალეთ მას შემდეგ, რაც database უკვე ერთხელ გაეშვა, PostgreSQL შეიძლება ძველ volume-ს იყენებდეს.

გაასუფთავეთ volume:

```bash
docker compose down -v
```

შემდეგ თავიდან გაუშვით:

```bash
docker compose up -d --build
```

## 14.3 port already allocated

ეს ნიშნავს, რომ port უკვე დაკავებულია.

ნახეთ running container-ები:

```bash
docker ps
```

გააჩერეთ compose:

```bash
docker compose down
```

შემდეგ თავიდან:

```bash
docker compose up -d --build
```

## 14.4 Dockerfile ვერ პოულობს ფაილს

შეამოწმეთ, სწორ ფოლდერში გაქვთ Dockerfile:

```text
api/Dockerfile
frontend/Dockerfile
```

და build command გაუშვით root ფოლდერიდან:

```bash
docker build -t wine-store-api:test ./api
```

```bash
docker build -t wine-store-frontend:test ./frontend
```

---

# 15. დავალება 7 — GitLab CI/CD

**ქულა: 8**

## მიზანი

GitLab-ზე push-ის შემდეგ pipeline უნდა გაეშვას და შეამოწმოს პროექტი.

root ფოლდერში შექმენით:

```text
.gitlab-ci.yml
```

## pipeline-ის მოთხოვნები

pipeline უნდა გაეშვას მხოლოდ `test` branch-ზე.

უნდა იყოს მინიმუმ 3 stage:

```yaml
stages:
  - validate
  - build
  - test
```

## .gitlab-ci.yml-ის მაგალითი

```yaml
stages:
  - validate
  - build
  - test

workflow:
  rules:
    - if: '$CI_COMMIT_BRANCH == "test"'
    - when: never

validate_files:
  stage: validate
  image: alpine:latest
  script:
    - test -f frontend/index.html
    - test -f frontend/Dockerfile
    - test -f api/server.js
    - test -f api/Dockerfile
    - test -f db/init.sql
    - test -f docker-compose.yml
    - echo "All required files exist"

build_images:
  stage: build
  image: docker:latest
  services:
    - docker:dind
  variables:
    DOCKER_TLS_CERTDIR: ""
  script:
    - docker build -t wine-store-frontend:test ./frontend
    - docker build -t wine-store-api:test ./api

test_app:
  stage: test
  image: alpine:latest
  script:
    - echo "Testing Wine Store application from test branch"
```

## pipeline-ის ახსნა

```yaml
workflow:
  rules:
```

ეს ნაწილი აკონტროლებს, რომელ branch-ზე გაეშვება pipeline.

```yaml
if: '$CI_COMMIT_BRANCH == "test"'
```

ნიშნავს, რომ pipeline გაეშვება მხოლოდ `test` branch-ზე.

```yaml
validate_files:
```

ამ job-ში მოწმდება, არსებობს თუ არა საჭირო ფაილები.

```yaml
build_images:
```

ამ job-ში Docker build კეთდება frontend-ისთვის და API-სთვის.

```yaml
test_app:
```

ამ job-ში მარტივი test message იბეჭდება.

## commit და push

```bash
git add .gitlab-ci.yml
git commit -m "add gitlab ci pipeline"
git push origin test
```

GitLab-ზე შედით project-ში და ნახეთ pipeline status.

საბოლოოდ უნდა გქონდეთ successful pipeline screenshot.

---

# 16. საბოლოო cleanup

გამოცდის ბოლოს გააჩერეთ აპლიკაცია:

```bash
docker compose down
```

თუ გინდათ database volume-იც წაშალოთ:

```bash
docker compose down -v
```

ნახეთ container-ები:

```bash
docker ps -a
```

---

# 17. საბოლოოდ რას აბარებთ

უნდა ჩააბაროთ:

1. GitLab repository link
2. Screenshot, სადაც ჩანს, რომ ხართ `test` branch-ზე
3. Screenshot frontend-ის:

```text
http://localhost:8080
```

4. Screenshot API health-ის:

```text
http://localhost:3000/health
```

5. Screenshot successful GitLab pipeline-ის
6. ფაილები:

```text
frontend/Dockerfile
api/Dockerfile
docker-compose.yml
.gitlab-ci.yml
```

---

# 18. საბოლოო შემოწმების checklist

სანამ ჩააბარებთ, შეამოწმეთ:

```text
[ ] ვმუშაობ test branch-ზე
[ ] frontend/index.html შეცვლილია test branch-ისთვის
[ ] db/init.sql-ში დამატებულია Khvanchkara Special
[ ] api/Dockerfile შექმნილია
[ ] frontend/Dockerfile შექმნილია
[ ] docker-compose.yml შექმნილია
[ ] docker compose up -d --build მუშაობს
[ ] http://localhost:8080 იხსნება
[ ] http://localhost:3000/health აბრუნებს OK-ს
[ ] http://localhost:3000/api/wines აჩვენებს ღვინოებს
[ ] .gitlab-ci.yml შექმნილია
[ ] test branch ატვირთულია GitLab-ზე
[ ] pipeline წარმატებით დასრულდა
[ ] screenshots მზად მაქვს
```

---

# 19. შეფასების რუკა

```text
Git workflow                         8 ქულა
Frontend ცვლილება                    6 ქულა
Database ცვლილება                    5 ქულა
Backend Dockerfile                   6 ქულა
Frontend Dockerfile                  5 ქულა
Docker Compose                      10 ქულა
GitLab CI/CD                         8 ქულა
Cleanup                              2 ქულა
-------------------------------------------
სულ                                 50 ქულა
```

---

# 20. მოკლე შეხსენება

ყველაზე მნიშვნელოვანი საკითხები:

```text
იმუშავეთ მხოლოდ test branch-ზე.
Docker Compose-ში API database-ს უკავშირდება DB_HOST=db-ით.
Frontend იხსნება localhost:8080-ზე.
API იხსნება localhost:3000-ზე.
ყველა საბოლოო ცვლილება უნდა იყოს GitLab-ზე test branch-ში.
```
