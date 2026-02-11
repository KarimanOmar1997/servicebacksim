const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// ArcGIS Feature Layer URL - Direct from floodtest layer
const FEATURE_LAYER_URL = 'https://services3.arcgis.com/N0l9vjYH8GLn5HZh/arcgis/rest/services/testcssblur/FeatureServer/0';

/**
 * POST /api/flood-simulation
 * Returns the feature layer URL only - displays existing layer as-is
 */
app.post('/api/flood-simulation', async (req, res) => {
  res.json({
    success: true,
    data: {
      featureLayer: {
        url: FEATURE_LAYER_URL
      }
    }
  });
});

/**
 * GET /api/feature-layer
 * Returns the feature layer URL
 */
app.get('/api/feature-layer', async (req, res) => {
  res.json({
    success: true,
    data: {
      url: FEATURE_LAYER_URL
    }
  });
});

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    featureLayerUrl: FEATURE_LAYER_URL
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🌊 Flood Simulation API running on port ${PORT}`);
  console.log(`📍 Feature Layer: ${FEATURE_LAYER_URL}`);
  console.log(`ℹ️  All endpoints return the existing layer URL without modification`);
});

module.exports = app;