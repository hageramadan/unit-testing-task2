import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { HeroServiceForLab } from './hero.lab.service';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideZonelessChangeDetection } from '@angular/core';

describe('3-hero service (http) testing:', () => {
  let heroService: HeroServiceForLab;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        HeroServiceForLab,
        provideHttpClient(),
        provideHttpClientTesting(),
        provideZonelessChangeDetection(),
      ],
    });

    heroService = TestBed.inject(HeroServiceForLab);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('getHeroes function: send request and receive response successfully', () => {
    const herosMock = [
      { id: 1, name: 'Iron-man', strength: 100 },
      { id: 2, name: 'Spider-man', strength: 150 },
      { id: 3, name: 'Batman', strength: 100 },
    ];

    heroService.getHeroes().subscribe((heros) => {
      expect(heros.length).toBe(3);
      expect(heros).toEqual(herosMock);
    });

    const req = httpMock.expectOne('http://localhost:3000/heroes');
    expect(req.request.method).toBe('GET');
    req.flush(herosMock);
  });

  it('updateHero function: send request and receive response successfully', () => {
    const heroMock = { id: 1, name: 'Superman Updated', strength: 120 };

    heroService.updateHero(heroMock).subscribe((res) => {
      expect(res).toEqual(heroMock);
    });

    const req = httpMock.expectOne('http://localhost:3000/heroes');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(heroMock);
    req.flush(heroMock);
  });

  afterEach(() => {
    httpMock.verify();
  });
});