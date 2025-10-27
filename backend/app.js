const express = require('express');
const redis = require('redis');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Redis-yhteys
const redisClient = redis.createClient({
  socket: {
    host: 'redis',
    port: 6379
  }
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));

// Yhdistä Redisiin
(async () => {
  await redisClient.connect();
  console.log('Yhdistetty Redis-tietokantaan');
})();

// CORS käyttöön
app.use(cors());
app.use(express.json());

// Logging middleware - logittaa kaikki pyynnöt
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleString('fi-FI');
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// Tervehdys-endpoint
app.get('/api/tervehdys', (req, res) => {
  res.json({ 
    viesti: 'Tervetuloa Docker-demoon!',
    palvelin: 'Backend API',
    aika: new Date().toLocaleString('fi-FI')
  });
});

// Laskuri-endpoint (käyttää Redisiä)
app.get('/api/laskuri', async (req, res) => {
  try {
    const laskuri = await redisClient.get('vierailut');
    const uusiLaskuri = laskuri ? parseInt(laskuri) + 1 : 1;
    await redisClient.set('vierailut', uusiLaskuri);
    
    res.json({ 
      vierailut: uusiLaskuri,
      viesti: `Tämä sivu on ladattu ${uusiLaskuri} kertaa!`
    });
  } catch (error) {
    res.status(500).json({ virhe: error.message });
  }
});

// Tallenna viesti Redisiin
app.post('/api/viestit', async (req, res) => {
  try {
    const { nimi, viesti } = req.body;
    
    if (!nimi || !viesti) {
      console.log('❌ Virhe: Puuttuvia kenttiä');
      return res.status(400).json({ virhe: 'Nimi ja viesti ovat pakollisia' });
    }
    
    const aikaleima = new Date().toISOString();
    const viestiData = JSON.stringify({
      nimi,
      viesti,
      aikaleima
    });
    
    // Tallenna viesti listaan
    await redisClient.rPush('viestit', viestiData);
    
    console.log(`✅ Tallennettu viesti Redisiin: ${nimi} - "${viesti}"`);
    
    res.json({ 
      success: true,
      viesti: 'Viesti tallennettu onnistuneesti!',
      data: { nimi, viesti, aikaleima }
    });
  } catch (error) {
    console.log(`❌ Virhe tallennuksessa: ${error.message}`);
    res.status(500).json({ virhe: error.message });
  }
});

// Hae kaikki viestit Redisistä
app.get('/api/viestit', async (req, res) => {
  try {
    console.log('📥 Haetaan viestejä Redisistä...');
    
    const viestit = await redisClient.lRange('viestit', 0, -1);
    const parsitutViestit = viestit.map(v => JSON.parse(v));
    
    console.log(`✅ Löydettiin ${parsitutViestit.length} viestiä`);
    
    res.json({ 
      success: true,
      maara: parsitutViestit.length,
      viestit: parsitutViestit.reverse() // Uusimmat ensin
    });
  } catch (error) {
    console.log(`❌ Virhe haussa: ${error.message}`);
    res.status(500).json({ virhe: error.message });
  }
});

// Poista kaikki viestit (tyhjennä)
app.delete('/api/viestit', async (req, res) => {
  try {
    await redisClient.del('viestit');
    console.log('🗑️  Kaikki viestit poistettu Redisistä');
    
    res.json({ 
      success: true,
      viesti: 'Kaikki viestit poistettu'
    });
  } catch (error) {
    console.log(`❌ Virhe poistossa: ${error.message}`);
    res.status(500).json({ virhe: error.message });
  }
});

// Terveys-tarkistus
app.get('/health', (req, res) => {
  res.json({ status: 'OK', palvelu: 'Backend' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend API käynnissä portissa ${PORT}`);
});
