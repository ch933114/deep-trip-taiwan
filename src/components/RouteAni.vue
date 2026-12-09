<template>
  <div id="cesiumContainer"></div>
</template>

<script setup>
import { onMounted } from 'vue'
import * as Cesium from 'cesium'

const ORS_API_KEY =
  'eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjkwYTAxNzYyYTk1NDQwNmI5MGViZTFhODgzY2VhNWJhIiwiaCI6Im11cm11cjY0In0='

async function fetchRoute(startLon, startLat, endLon, endLat) {
  const url = `https://api.openrouteservice.org/v2/directions/foot-walking?api_key=${ORS_API_KEY}&start=${startLon},${startLat}&end=${endLon},${endLat}`
  const response = await fetch(url)
  if (!response.ok) throw new Error('OpenRouteService API error')
  const data = await response.json()
  return data.features[0].geometry.coordinates // 回傳經緯度陣列 [[lon, lat], ...]
}

onMounted(async () => {
  Cesium.Ion.defaultAccessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJhOTYxNjhhZC1jZWY3LTQ0ZGYtYWM3Yy02MWM1ZWI0NGUyMzciLCJpZCI6MTEyMjgsImlhdCI6MTc0MzQ5MjUzNn0.dvr60r91-GF5T86KPF_M9i1sUpp604C-cp7M-jrtaBw'

  const viewer = new Cesium.Viewer('cesiumContainer', {
    shouldAnimate: true,
    timeline: true,
    animation: true,
    baseLayerPicker: false,
    navigationHelpButton: false,
    geocoder: false,
    homeButton: false,
  })

  // 起點終點 (經度, 緯度)
  const start = [120.816303, 24.546726]
  const end = [120.8229754, 24.550717]

  try {
    // 取得路徑經緯度點陣列
    const routeCoords = await fetchRoute(start[0], start[1], end[0], end[1])

    // 把經緯度轉成 Cesium Cartesian3 陣列
    const routePositions = routeCoords.map(([lon, lat]) =>
      Cesium.Cartesian3.fromDegrees(lon, lat, 0),
    )

    // 新增：畫出路徑 polyline，藍色半透明線條
    viewer.entities.add({
      polyline: {
        positions: routePositions,
        width: 4,
        material: Cesium.Color.BLUE.withAlpha(0.7),
      },
    })

    // 計算整條路徑距離(約略)
    let totalDistance = 0
    for (let i = 1; i < routePositions.length; i++) {
      totalDistance += Cesium.Cartesian3.distance(routePositions[i], routePositions[i - 1])
    }

    // 跑步速度 (m/s)
    const runningSpeed = 3 // 3 m/s 約10.8 km/h

    // 動畫總秒數
    const totalSeconds = totalDistance / runningSpeed

    // 時間範圍
    const startTime = Cesium.JulianDate.fromDate(new Date())
    const stopTime = Cesium.JulianDate.addSeconds(startTime, totalSeconds, new Cesium.JulianDate())

    viewer.clock.startTime = startTime.clone()
    viewer.clock.stopTime = stopTime.clone()
    viewer.clock.currentTime = startTime.clone()
    viewer.clock.clockRange = Cesium.ClockRange.LOOP_STOP
    viewer.timeline.zoomTo(startTime, stopTime)

    // 路徑時間對應位置
    const positionProperty = new Cesium.SampledPositionProperty()

    // 依照距離比例分配時間點
    let cumulativeDistance = 0
    positionProperty.addSample(startTime, routePositions[0])
    for (let i = 1; i < routePositions.length; i++) {
      const segmentDistance = Cesium.Cartesian3.distance(routePositions[i], routePositions[i - 1])
      cumulativeDistance += segmentDistance
      const time = Cesium.JulianDate.addSeconds(
        startTime,
        (cumulativeDistance / totalDistance) * totalSeconds,
        new Cesium.JulianDate(),
      )
      positionProperty.addSample(time, routePositions[i])
    }

    // 建立模型
    const modelEntity = viewer.entities.add({
      position: positionProperty,
      model: {
        uri: 'cesium/Cesium_Man.glb',
        scale: 1.5,
      },
      orientation: new Cesium.VelocityOrientationProperty(positionProperty),
    })

    // 追蹤模型
    // viewer.trackedEntity = modelEntity
    // 想要距離模型的距離（單位：公尺）
    const followDistance = 35

    viewer.scene.postRender.addEventListener(function () {
      const currentTime = viewer.clock.currentTime
      const position = modelEntity.position.getValue(currentTime)

      if (position) {
        // 建立模型的東北天座標系
        const transform = Cesium.Transforms.eastNorthUpToFixedFrame(position)

        // 從模型後方跟隨，調整距離與高度
        const offset = new Cesium.Cartesian3(0.0, -followDistance, followDistance * 0.5)

        // 計算出新的鏡頭位置
        const cameraPosition = Cesium.Matrix4.multiplyByPoint(
          transform,
          offset,
          new Cesium.Cartesian3(),
        )

        // 鏡頭看向模型
        viewer.camera.lookAt(position, offset)
      }
    })
  } catch (error) {
    alert('路徑取得失敗: ' + error.message)
  }
})
</script>
