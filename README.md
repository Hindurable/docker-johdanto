# 🐳 Docker-johdanto

Tämä on yksinkertainen demo-projekti, joka havainnollistaa Dockerin, Docker Composen ja konttien välisen verkotuksen käyttöä.

## 📋 Projektin rakenne

```
docker-johdanto/
├── frontend/
│   ├── Dockerfile          # Frontend-kontin määrittelyt
│   └── index.html          # Web-käyttöliittymä
├── backend/
│   ├── Dockerfile          # Backend-kontin määrittelyt
│   ├── package.json        # Node.js riippuvuudet
│   ├── app.js              # Express API
│   └── .dockerignore       # Tiedostot joita ei kopioida imageen
├── docker-compose.yml      # Kaikkien palveluiden orkestraatio
└── README.md               # Tämä tiedosto
```

## 🎯 Mitä tämä demo opettaa?

1. **Dockerfile**: Miten luodaan omia Docker-imageja
2. **Docker Compose**: Miten hallitaan useita kontteja yhtenä sovelluksena
3. **Verkotus**: Miten kontit kommunikoivat keskenään
4. **Volumet**: Miten data säilyy konttien uudelleenkäynnistysten välillä
5. **Portit**: Miten kontit altistetaan host-koneelle

## 🏗️ Arkkitehtuuri

Sovellus koostuu kolmesta palvelusta:

- **Frontend** (Nginx): Staattinen web-sivu portissa 8080
- **Backend** (Node.js + Express): REST API portissa 3000
- **Redis**: Tietokanta vierailulaskurille portissa 6379

Kaikki palvelut kommunikoivat keskenään `demo-network` -nimisessä Docker-verkossa.

## 🚀 Pika-aloitus

### Esivalmistelut

Varmista, että sinulla on asennettuna:
- Docker Desktop (Windows/Mac) tai Docker Engine (Linux)
- Docker Compose (tulee Docker Desktopin mukana)

Tarkista asennukset:
```bash
docker --version
docker-compose --version
```

### Käynnistä sovellus

1. **Käynnistä kaikki palvelut taustalla:**
```bash
docker-compose up -d
```

2. **Avaa selaimessa:**
   - Frontend: http://localhost:8080
   - Backend API: http://localhost:3000/api/tervehdys

3. **Katso lokeja:**
```bash
docker-compose logs -f
```

4. **Pysäytä sovellus:**
```bash
docker-compose down
```

## 📚 Docker-komennot askel askeleelta

### 1. Imageiden rakentaminen

**Rakenna kaikki imaget:**
```bash
docker-compose build
```

**Rakenna vain yksi palvelu:**
```bash
docker-compose build backend
```

**Rakenna ilman välimuistia (puhdas build):**
```bash
docker-compose build --no-cache
```

### 2. Konttien käynnistys ja pysäytys

**Käynnistä palvelut:**
```bash
docker-compose up
```

**Käynnistä taustalla (detached mode):**
```bash
docker-compose up -d
```

**Käynnistä ja rakenna samalla:**
```bash
docker-compose up --build
```

**Pysäytä palvelut:**
```bash
docker-compose stop
```

**Pysäytä ja poista kontit:**
```bash
docker-compose down
```

**Pysäytä ja poista kontit + volumet:**
```bash
docker-compose down -v
```

### 3. Konttien tarkastelu

**Listaa käynnissä olevat kontit:**
```bash
docker-compose ps
```

**Katso kaikkien palveluiden lokeja:**
```bash
docker-compose logs
```

**Katso yhden palvelun lokeja:**
```bash
docker-compose logs backend
```

**Seuraa lokeja reaaliajassa:**
```bash
docker-compose logs -f
```

**Näytä vain viimeiset 50 riviä:**
```bash
docker-compose logs --tail=50
```

### 4. Konttien sisälle pääsy

**Avaa shell backend-konttiin:**
```bash
docker-compose exec backend sh
```

**Avaa shell frontend-konttiin:**
```bash
docker-compose exec frontend sh
```

**Avaa Redis CLI:**
```bash
docker-compose exec redis redis-cli
```

**Aja yksittäinen komento kontissa:**
```bash
docker-compose exec backend npm --version
```

### 5. Resurssien hallinta

**Näytä konttien resurssien käyttö:**
```bash
docker stats
```

**Listaa kaikki imaget:**
```bash
docker images
```

**Listaa kaikki volumet:**
```bash
docker volume ls
```

**Poista käyttämättömät imaget:**
```bash
docker image prune
```

**Poista kaikki pysäytetyt kontit:**
```bash
docker container prune
```

**Poista kaikki käyttämättömät volumet:**
```bash
docker volume prune
```

**Siivoa kaikki (kontit, verkot, imaget, cache):**
```bash
docker system prune -a
```

## 🔍 Hyödyllisiä debug-komentoja

**Tarkastele kontin tietoja:**
```bash
docker inspect docker-demo-backend
```

**Katso kontin prosessit:**
```bash
docker-compose top
```

**Tarkastele verkon tietoja:**
```bash
docker network inspect docker-johdanto_demo-network
```

**Tarkastele volumen tietoja:**
```bash
docker volume inspect docker-johdanto_redis-data
```

**Kopioi tiedosto kontista ulos:**
```bash
docker cp docker-demo-backend:/app/package.json ./package-backup.json
```

## 🧪 Testaa sovellusta

### API-testaus curl-komennolla

**Tervehdys-endpoint:**
```bash
curl http://localhost:3000/api/tervehdys
```

**Laskuri-endpoint:**
```bash
curl http://localhost:3000/api/laskuri
```

**Health check:**
```bash
curl http://localhost:3000/health
```

### Redis-tietokannan testaus

**Yhdistä Redis CLI:hin:**
```bash
docker-compose exec redis redis-cli
```

**Redis-komennot:**
```redis
GET vierailut          # Hae laskurin arvo
SET vierailut 0        # Nollaa laskuri
KEYS *                 # Listaa kaikki avaimet
FLUSHALL               # Tyhjennä koko tietokanta
```

## 🎓 Opetuskäyttö - Harjoituksia

### Harjoitus 1: Muokkaa sovellusta

1. Muokkaa `frontend/index.html` tiedostoa
2. Rakenna frontend uudelleen: `docker-compose build frontend`
3. Käynnistä uudelleen: `docker-compose up -d`
4. Päivitä selain ja katso muutokset

### Harjoitus 2: Seuraa lokeja

1. Käynnistä sovellus: `docker-compose up`
2. Avaa toinen terminaali
3. Päivitä frontend-sivu selaimessa
4. Katso miten backend logittaa pyynnöt

### Harjoitus 3: Skaalaa palveluita

```bash
docker-compose up -d --scale backend=3
```

Tämä käynnistää 3 backend-instanssia (vaatii load balancerin toimiakseen oikein).

### Harjoitus 4: Muuta ympäristömuuttujia

Lisää `docker-compose.yml` tiedostoon backend-palveluun:
```yaml
environment:
  - NODE_ENV=development
  - API_PORT=3000
```

### Harjoitus 5: Lisää uusi endpoint

1. Avaa `backend/app.js`
2. Lisää uusi endpoint:
```javascript
app.get('/api/aika', (req, res) => {
  res.json({ aika: new Date().toISOString() });
});
```
3. Rakenna ja käynnistä uudelleen
4. Testaa: `curl http://localhost:3000/api/aika`

## 🐛 Yleisiä ongelmia

### Portit jo käytössä

**Virhe:** `port is already allocated`

**Ratkaisu:**
```bash
# Katso mikä käyttää porttia
netstat -ano | findstr :8080

# Pysäytä kaikki kontit
docker-compose down

# Tai vaihda portti docker-compose.yml tiedostossa
```

### Kontit eivät käynnisty

**Tarkista lokit:**
```bash
docker-compose logs backend
```

**Rakenna uudelleen ilman välimuistia:**
```bash
docker-compose build --no-cache
docker-compose up
```

### Redis-yhteys ei toimi

**Varmista että Redis on käynnissä:**
```bash
docker-compose ps redis
```

**Testaa yhteys:**
```bash
docker-compose exec redis redis-cli ping
# Pitäisi vastata: PONG
```

## 📖 Docker-käsitteet

- **Image**: Valmis paketti joka sisältää sovelluksen ja sen riippuvuudet
- **Container**: Käynnissä oleva instanssi imagesta
- **Dockerfile**: Resepti imagen rakentamiseen
- **docker-compose.yml**: Määrittelee monta palvelua ja niiden konfiguraation
- **Volume**: Pysyvä tallennustila joka säilyy kontin poiston jälkeen
- **Network**: Virtuaalinen verkko jossa kontit voivat kommunikoida
- **Port mapping**: Kontin portin yhdistäminen host-koneen porttiin

## 🔗 Lisäresurssit

- [Docker virallinen dokumentaatio](https://docs.docker.com/)
- [Docker Compose dokumentaatio](https://docs.docker.com/compose/)
- [Docker Hub](https://hub.docker.com/) - Valmiita imageja
- [Dockerfile best practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)

## 📝 Muistiinpanot opettajalle

### Demon kulku (45-60 min)

1. **Johdanto (5 min)**: Mikä on Docker ja miksi sitä käytetään
2. **Dockerfile (10 min)**: Käy läpi backend/Dockerfile rivi riviltä
3. **Imagen rakentaminen (5 min)**: `docker-compose build`
4. **Käynnistys (5 min)**: `docker-compose up`
5. **Testaus (10 min)**: Avaa selaimessa, testaa API:a, katso lokeja
6. **Verkotus (10 min)**: Selitä miten kontit löytävät toisensa
7. **Volumet (5 min)**: Näytä miten Redis-data säilyy
8. **Käytännön harjoituksia (10 min)**: Anna opiskelijoiden kokeilla

### Keskeiset opetuspisteet

✅ Dockerfile on resepti imagen rakentamiseen  
✅ Yksi prosessi per kontti (best practice)  
✅ Kontit ovat eristettyjä mutta voivat kommunikoida verkkojen kautta  
✅ Volumet säilyttävät datan kontin poiston jälkeen  
✅ Docker Compose helpottaa monen kontin hallintaa  
✅ Port mapping: kontin sisäinen portti → host-portti  

## 📄 Lisenssi

Tämä demo on vapaasti käytettävissä opetuskäyttöön.
