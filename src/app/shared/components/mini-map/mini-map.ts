import {
  AfterViewInit,
  Component,
  computed,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken = environment.MAPBOX_KEY;

@Component({
  selector: 'app-mini-map',
  imports: [],
  templateUrl: './mini-map.html',
  styles: `
    div{
      width: 340px;
      height: 260px;
    }
  `,
})
export class MiniMap implements AfterViewInit {
  lat = input.required<number>();
  lng = input.required<number>();

  divElement = viewChild<ElementRef>('map');
  map = signal<mapboxgl.Map | null>(null);

  coordinates = computed(() => ({
    lat: this.lat(),
    lng: this.lng(),
  }));

  async ngAfterViewInit(): Promise<void> {
    if (!this.divElement()?.nativeElement) return;
    await new Promise((resolve) => setTimeout(resolve, 400));
    const { lat, lng } = this.coordinates();

    const elment = this.divElement()!.nativeElement;

    const map = new mapboxgl.Map({
      container: elment,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [lng!, lat!],
      zoom: 14,
      interactive: false,
    });

    const marker = new mapboxgl.Marker().setLngLat([lng!, lat!]).addTo(map);
  }
}
