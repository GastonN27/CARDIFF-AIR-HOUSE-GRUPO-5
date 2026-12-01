var APP_DATA = {
  "scenes": [
    {
      "id": "0-ira",
      "name": "IRA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 400,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.011782114927974874,
          "pitch": -0.05003098825518393,
          "rotation": 0,
          "target": "1-ansiedad"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-ansiedad",
      "name": "ANSIEDAD",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 400,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.03827495070236786,
          "pitch": 0.038246908430739524,
          "rotation": 0,
          "target": "2-felicidad"
        },
        {
          "yaw": -3.0997904251178845,
          "pitch": 0.05529343801999609,
          "rotation": 0,
          "target": "0-ira"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-felicidad",
      "name": "FELICIDAD",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 400,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.0470958382993274,
          "pitch": -0.014710933295429385,
          "rotation": 0,
          "target": "3-amor"
        },
        {
          "yaw": 3.1319353586191685,
          "pitch": -0.13226206712059252,
          "rotation": 0,
          "target": "1-ansiedad"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-amor",
      "name": "AMOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 400,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.9353736036466351,
          "pitch": 0.1388226135214179,
          "rotation": 0,
          "target": "4-calma"
        },
        {
          "yaw": 2.633294228305342,
          "pitch": 0.14098331154378307,
          "rotation": 0,
          "target": "2-felicidad"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-calma",
      "name": "CALMA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 443.5,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.720670970473286,
          "pitch": 0.06971050718799532,
          "rotation": 0,
          "target": "3-amor"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
