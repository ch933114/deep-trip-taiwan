<template>
  <div id="map" class="h-full w-full"></div>
</template>

<script setup>
import { onMounted } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const A1 = [24.546726, 120.816383] // 起點
const A2 = [24.550717, 120.8229754] // 終點
const B1 = [24.5698155, 120.8218033] // 起點
const B2 = [24.550717, 120.8229754] // 終點

// 設定 icon 樣式
const iconA = L.divIcon({
  html: `<div style="background:#007bff;color:white;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-weight:bold">A</div>`,
  className: '',
  iconSize: [30, 30],
  iconAnchor: [15, 30],
})

const iconB = L.divIcon({
  html: `<div style="background:#007bff;color:white;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-weight:bold">B</div>`,
  className: '',
  iconSize: [30, 30],
  iconAnchor: [15, 30],
})

const iconC = L.divIcon({
  html: `<div style="background:#007bff;color:white;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-weight:bold">C</div>`,
  className: '',
  iconSize: [30, 30],
  iconAnchor: [15, 30],
})

onMounted(() => {
  const map = L.map('map').setView(A2, 13)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'Map data © OpenStreetMap contributors',
  }).addTo(map)

  // 加上自訂標記
  L.marker(A1, { icon: iconA }).addTo(map).bindPopup('起點 A')
  L.marker(A2, { icon: iconB }).addTo(map).bindPopup('終點 B')
  L.marker(B1, { icon: iconC }).addTo(map).bindPopup('起點 C')
  L.marker(B2, { icon: iconB }).addTo(map).bindPopup('終點 B')

  // 儲存所有路線的點來 fitBounds
  const allLatLngs = []

  const drawRoute = (start, end) => {
    return fetch(
      `https://api.openrouteservice.org/v2/directions/driving-car?api_key=eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjkwYTAxNzYyYTk1NDQwNmI5MGViZTFhODgzY2VhNWJhIiwiaCI6Im11cm11cjY0In0=&start=${start[1]},${start[0]}&end=${end[1]},${end[0]}`,
    )
      .then((res) => res.json())
      .then((data) => {
        const coords = data.features[0].geometry.coordinates
        const latlngs = coords.map((coord) => [coord[1], coord[0]])
        allLatLngs.push(...latlngs) // 合併路線
        L.polyline(latlngs, { color: '#007bff' }).addTo(map)
      })
  }

  Promise.all([drawRoute(A1, A2), drawRoute(B1, B2)]).then(() => {
    if (allLatLngs.length > 0) {
      const bounds = L.latLngBounds(allLatLngs)
      map.fitBounds(bounds)
    }
  })
})
</script>
