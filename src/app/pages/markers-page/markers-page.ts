import { AfterViewInit, Component, ElementRef, signal, viewChild } from '@angular/core';
import mapboxgl, { LngLatLike } from 'mapbox-gl';
import { environment } from '../../../environments/environment.development';
import { v4 as UUID } from 'uuid';
mapboxgl.accessToken = environment.MAPBOX_KEY;

interface AppMarker {
  id: string;
  mapboxmarker: mapboxgl.Marker;
}

@Component({
  selector: 'app-markers-page',
  imports: [],
  templateUrl: './markers-page.html',
})
export class MarkersPage implements AfterViewInit {
  divElement = viewChild<ElementRef>('map');
  markers = signal<AppMarker[]>([]);

  map = signal<mapboxgl.Map | null>(null);
  coordinates = signal({
    lat: -0.446817,
    lng: 39.507245,
  });

  zoom = signal(14);

  async ngAfterViewInit(): Promise<void> {
    if (!this.divElement()?.nativeElement) return;
    const { lat, lng } = this.coordinates();

    const elment = this.divElement()!.nativeElement;

    const map = new mapboxgl.Map({
      container: elment,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [lat!, lng!],
      zoom: this.zoom(),
    });

    const marker = new mapboxgl.Marker({
      draggable: true,
    })
      .setLngLat([-0.446817, 39.507245])
      .addTo(map);

    marker.on('dragend', (event) => {
      console.log(event);
    });

    this.mapListeners(map);
  }

  mapListeners(map: mapboxgl.Map) {
    map.on('click', (event) => this.mapClick(event));
    this.map.set(map);
  }

  mapClick(event: mapboxgl.MapMouseEvent) {
    if (!this.map()) return;

    const color = '#xxxxxx'.replace(/x/g, (y) => ((Math.random() * 16) | 0).toString(16));
    const marker = new mapboxgl.Marker({
      draggable: true,
      color,
    })
      .setLngLat([event.lngLat.lng, event.lngLat.lat])
      .addTo(this.map()!);
    const newMarker: AppMarker = {
      id: UUID(),
      mapboxmarker: marker,
    };

    this.markers.update((markers) => [...markers, newMarker]);
  }

  flyToMarker(lngLat: LngLatLike) {
    if (!this.map()) return;
    this.map()?.flyTo({
      center: lngLat,
    });
  }

  deleteMarker(removeMarker: AppMarker) {
    if (!this.map()) return;
    removeMarker.mapboxmarker.remove();
    this.markers.update((markers) => {
      return markers.filter((marker) => marker.id !== removeMarker.id);
    });
  }
}
