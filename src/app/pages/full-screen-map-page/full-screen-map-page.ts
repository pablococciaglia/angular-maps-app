import { AfterViewInit, Component, effect, ElementRef, signal, viewChild } from '@angular/core';
import mapboxgl, { LngLat } from 'mapbox-gl';
import { environment } from '../../../environments/environment.development';
import { DecimalPipe } from '@angular/common';

mapboxgl.accessToken = environment.MAPBOX_KEY;

@Component({
  selector: 'app-full-screen-map-page',
  imports: [DecimalPipe],
  templateUrl: './full-screen-map-page.html',
  styles: `
    div{
      width: 100vw;
      height: calc(100vh - 64px);
    }

    #controls {
      background-color: white;
      padding: 10px;
      border-radius: 5px;
      position: fixed;
      bottom: 25px;
      right: 10px;
      z-index: 9999;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
      border: 1px solid #e2e8f0;
      width: 250px;
    }
  `,
})
export class FullScreenMapPage implements AfterViewInit {
  divElement = viewChild<ElementRef<'div'>>('map');

  map = signal<mapboxgl.Map | null>(null);
  coordinates = signal<Partial<LngLat>>({
    lat: -0.446817,
    lng: 39.507245,
  });

  zoom = signal(14);

  zoomEffect = effect(() => {
    if (!this.map()) return;
    // this.map()?.zoomTo(this.zoom());
    this.map()?.setZoom(this.zoom());
  });

  async ngAfterViewInit(): Promise<void> {
    const { lat, lng } = this.coordinates();
    if (!this.divElement()?.nativeElement) return;

    const elment = this.divElement()!.nativeElement;
    const map = new mapboxgl.Map({
      container: elment,
      center: [lat!, lng!],
      zoom: this.zoom(),
    });
    this.mapListeners(map);
  }

  mapListeners(map: mapboxgl.Map) {
    map.on('zoomend', (event) => {
      const newZoom = event.target.getZoom();
      this.zoom.set(newZoom);
    });

    map.on('moveend', () => {
      const center = map.getCenter();
      this.coordinates.set(center);
    });

    map.addControl(new mapboxgl.FullscreenControl());
    map.addControl(new mapboxgl.NavigationControl());

    this.map.set(map);
  }
}
