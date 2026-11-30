export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  photoCount: number;
  category:
    | 'Convocation'
    | 'Leadership'
    | 'Campus & Facilities'
    | 'Academic & Workshops'
    | 'Community';
  coverImage: string;
  caption: string;
  photos: GalleryPhoto[];
}

export const galleryAlbums: GalleryAlbum[] = [
  {
    "id": "vc-inauguration",
    "title": "VC Inauguration",
    "photoCount": 6,
    "category": "Leadership",
    "coverImage": "/images/insiderun/gallery-full/vc-inauguration/001.jpg",
    "caption": "Inauguration of the 4th Substantive Vice-Chancellor of Redeemer's University.",
    "photos": [
      {
        "id": "vc-inauguration-1",
        "src": "/images/insiderun/gallery-full/vc-inauguration/001.jpg",
        "alt": "VC Inauguration photo 1"
      },
      {
        "id": "vc-inauguration-2",
        "src": "/images/insiderun/gallery-full/vc-inauguration/002.jpg",
        "alt": "VC Inauguration photo 2"
      },
      {
        "id": "vc-inauguration-3",
        "src": "/images/insiderun/gallery-full/vc-inauguration/003.jpg",
        "alt": "VC Inauguration photo 3"
      },
      {
        "id": "vc-inauguration-4",
        "src": "/images/insiderun/gallery-full/vc-inauguration/004.jpg",
        "alt": "VC Inauguration photo 4"
      },
      {
        "id": "vc-inauguration-5",
        "src": "/images/insiderun/gallery-full/vc-inauguration/005.jpg",
        "alt": "VC Inauguration photo 5"
      },
      {
        "id": "vc-inauguration-6",
        "src": "/images/insiderun/gallery-full/vc-inauguration/006.jpg",
        "alt": "VC Inauguration photo 6"
      }
    ]
  },
  {
    "id": "meeting-with-the-visitor",
    "title": "Meeting with the Visitor",
    "photoCount": 8,
    "category": "Leadership",
    "coverImage": "/images/insiderun/gallery-full/meeting-with-the-visitor/001.jpg",
    "caption": "University leadership and community gathering with the Visitor, Pastor E.A. Adeboye.",
    "photos": [
      {
        "id": "meeting-with-the-visitor-1",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/001.jpg",
        "alt": "Meeting with the Visitor photo 1"
      },
      {
        "id": "meeting-with-the-visitor-2",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/002.jpg",
        "alt": "Meeting with the Visitor photo 2"
      },
      {
        "id": "meeting-with-the-visitor-3",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/003.jpg",
        "alt": "Meeting with the Visitor photo 3"
      },
      {
        "id": "meeting-with-the-visitor-4",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/004.jpg",
        "alt": "Meeting with the Visitor photo 4"
      },
      {
        "id": "meeting-with-the-visitor-5",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/005.jpg",
        "alt": "Meeting with the Visitor photo 5"
      },
      {
        "id": "meeting-with-the-visitor-6",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/006.jpg",
        "alt": "Meeting with the Visitor photo 6"
      },
      {
        "id": "meeting-with-the-visitor-7",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/007.jpg",
        "alt": "Meeting with the Visitor photo 7"
      },
      {
        "id": "meeting-with-the-visitor-8",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/008.jpg",
        "alt": "Meeting with the Visitor photo 8"
      }
    ]
  },
  {
    "id": "convocation-lecture",
    "title": "Convocation Lecture",
    "photoCount": 8,
    "category": "Convocation",
    "coverImage": "/images/insiderun/gallery-full/convocation-lecture/001.jpg",
    "caption": "Distinguished scholars and guests gathered for the annual Convocation Lecture.",
    "photos": [
      {
        "id": "convocation-lecture-1",
        "src": "/images/insiderun/gallery-full/convocation-lecture/001.jpg",
        "alt": "Convocation Lecture photo 1"
      },
      {
        "id": "convocation-lecture-2",
        "src": "/images/insiderun/gallery-full/convocation-lecture/002.jpg",
        "alt": "Convocation Lecture photo 2"
      },
      {
        "id": "convocation-lecture-3",
        "src": "/images/insiderun/gallery-full/convocation-lecture/003.jpg",
        "alt": "Convocation Lecture photo 3"
      },
      {
        "id": "convocation-lecture-4",
        "src": "/images/insiderun/gallery-full/convocation-lecture/004.jpg",
        "alt": "Convocation Lecture photo 4"
      },
      {
        "id": "convocation-lecture-5",
        "src": "/images/insiderun/gallery-full/convocation-lecture/005.jpg",
        "alt": "Convocation Lecture photo 5"
      },
      {
        "id": "convocation-lecture-6",
        "src": "/images/insiderun/gallery-full/convocation-lecture/006.jpg",
        "alt": "Convocation Lecture photo 6"
      },
      {
        "id": "convocation-lecture-7",
        "src": "/images/insiderun/gallery-full/convocation-lecture/007.jpg",
        "alt": "Convocation Lecture photo 7"
      },
      {
        "id": "convocation-lecture-8",
        "src": "/images/insiderun/gallery-full/convocation-lecture/008.jpg",
        "alt": "Convocation Lecture photo 8"
      }
    ]
  },
  {
    "id": "anointing-service",
    "title": "Anointing Service",
    "photoCount": 31,
    "category": "Convocation",
    "coverImage": "/images/insiderun/gallery-full/anointing-service/001.jpg",
    "caption": "Spiritual commissioning and prayers for graduating students during Convocation week.",
    "photos": [
      {
        "id": "anointing-service-1",
        "src": "/images/insiderun/gallery-full/anointing-service/001.jpg",
        "alt": "Anointing Service photo 1"
      },
      {
        "id": "anointing-service-2",
        "src": "/images/insiderun/gallery-full/anointing-service/002.jpg",
        "alt": "Anointing Service photo 2"
      },
      {
        "id": "anointing-service-3",
        "src": "/images/insiderun/gallery-full/anointing-service/003.jpg",
        "alt": "Anointing Service photo 3"
      },
      {
        "id": "anointing-service-4",
        "src": "/images/insiderun/gallery-full/anointing-service/004.jpg",
        "alt": "Anointing Service photo 4"
      },
      {
        "id": "anointing-service-5",
        "src": "/images/insiderun/gallery-full/anointing-service/005.jpg",
        "alt": "Anointing Service photo 5"
      },
      {
        "id": "anointing-service-6",
        "src": "/images/insiderun/gallery-full/anointing-service/006.jpg",
        "alt": "Anointing Service photo 6"
      },
      {
        "id": "anointing-service-7",
        "src": "/images/insiderun/gallery-full/anointing-service/007.jpg",
        "alt": "Anointing Service photo 7"
      },
      {
        "id": "anointing-service-8",
        "src": "/images/insiderun/gallery-full/anointing-service/008.jpg",
        "alt": "Anointing Service photo 8"
      },
      {
        "id": "anointing-service-9",
        "src": "/images/insiderun/gallery-full/anointing-service/009.jpg",
        "alt": "Anointing Service photo 9"
      },
      {
        "id": "anointing-service-10",
        "src": "/images/insiderun/gallery-full/anointing-service/010.jpg",
        "alt": "Anointing Service photo 10"
      },
      {
        "id": "anointing-service-11",
        "src": "/images/insiderun/gallery-full/anointing-service/011.jpg",
        "alt": "Anointing Service photo 11"
      },
      {
        "id": "anointing-service-12",
        "src": "/images/insiderun/gallery-full/anointing-service/012.jpg",
        "alt": "Anointing Service photo 12"
      },
      {
        "id": "anointing-service-13",
        "src": "/images/insiderun/gallery-full/anointing-service/013.jpg",
        "alt": "Anointing Service photo 13"
      },
      {
        "id": "anointing-service-14",
        "src": "/images/insiderun/gallery-full/anointing-service/014.jpg",
        "alt": "Anointing Service photo 14"
      },
      {
        "id": "anointing-service-15",
        "src": "/images/insiderun/gallery-full/anointing-service/015.jpg",
        "alt": "Anointing Service photo 15"
      },
      {
        "id": "anointing-service-16",
        "src": "/images/insiderun/gallery-full/anointing-service/016.jpg",
        "alt": "Anointing Service photo 16"
      },
      {
        "id": "anointing-service-17",
        "src": "/images/insiderun/gallery-full/anointing-service/017.jpg",
        "alt": "Anointing Service photo 17"
      },
      {
        "id": "anointing-service-18",
        "src": "/images/insiderun/gallery-full/anointing-service/018.jpg",
        "alt": "Anointing Service photo 18"
      },
      {
        "id": "anointing-service-19",
        "src": "/images/insiderun/gallery-full/anointing-service/019.jpg",
        "alt": "Anointing Service photo 19"
      },
      {
        "id": "anointing-service-20",
        "src": "/images/insiderun/gallery-full/anointing-service/020.jpg",
        "alt": "Anointing Service photo 20"
      },
      {
        "id": "anointing-service-21",
        "src": "/images/insiderun/gallery-full/anointing-service/021.jpg",
        "alt": "Anointing Service photo 21"
      },
      {
        "id": "anointing-service-22",
        "src": "/images/insiderun/gallery-full/anointing-service/022.jpg",
        "alt": "Anointing Service photo 22"
      },
      {
        "id": "anointing-service-23",
        "src": "/images/insiderun/gallery-full/anointing-service/023.jpg",
        "alt": "Anointing Service photo 23"
      },
      {
        "id": "anointing-service-24",
        "src": "/images/insiderun/gallery-full/anointing-service/024.jpg",
        "alt": "Anointing Service photo 24"
      },
      {
        "id": "anointing-service-25",
        "src": "/images/insiderun/gallery-full/anointing-service/025.jpg",
        "alt": "Anointing Service photo 25"
      },
      {
        "id": "anointing-service-26",
        "src": "/images/insiderun/gallery-full/anointing-service/026.jpg",
        "alt": "Anointing Service photo 26"
      },
      {
        "id": "anointing-service-27",
        "src": "/images/insiderun/gallery-full/anointing-service/027.jpg",
        "alt": "Anointing Service photo 27"
      },
      {
        "id": "anointing-service-28",
        "src": "/images/insiderun/gallery-full/anointing-service/028.jpg",
        "alt": "Anointing Service photo 28"
      },
      {
        "id": "anointing-service-29",
        "src": "/images/insiderun/gallery-full/anointing-service/029.jpg",
        "alt": "Anointing Service photo 29"
      },
      {
        "id": "anointing-service-30",
        "src": "/images/insiderun/gallery-full/anointing-service/030.jpg",
        "alt": "Anointing Service photo 30"
      },
      {
        "id": "anointing-service-31",
        "src": "/images/insiderun/gallery-full/anointing-service/031.jpg",
        "alt": "Anointing Service photo 31"
      }
    ]
  },
  {
    "id": "ambassadors-cocktail",
    "title": "Ambassadors Cocktail",
    "photoCount": 21,
    "category": "Convocation",
    "coverImage": "/images/insiderun/gallery-full/ambassadors-cocktail/001.jpg",
    "caption": "An evening of networking and celebration for student ambassadors and alumni.",
    "photos": [
      {
        "id": "ambassadors-cocktail-1",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/001.jpg",
        "alt": "Ambassadors Cocktail photo 1"
      },
      {
        "id": "ambassadors-cocktail-2",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/002.jpg",
        "alt": "Ambassadors Cocktail photo 2"
      },
      {
        "id": "ambassadors-cocktail-3",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/003.jpg",
        "alt": "Ambassadors Cocktail photo 3"
      },
      {
        "id": "ambassadors-cocktail-4",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/004.jpg",
        "alt": "Ambassadors Cocktail photo 4"
      },
      {
        "id": "ambassadors-cocktail-5",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/005.jpg",
        "alt": "Ambassadors Cocktail photo 5"
      },
      {
        "id": "ambassadors-cocktail-6",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/006.jpg",
        "alt": "Ambassadors Cocktail photo 6"
      },
      {
        "id": "ambassadors-cocktail-7",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/008.jpg",
        "alt": "Ambassadors Cocktail photo 7"
      },
      {
        "id": "ambassadors-cocktail-8",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/009.jpg",
        "alt": "Ambassadors Cocktail photo 8"
      },
      {
        "id": "ambassadors-cocktail-9",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/010.jpg",
        "alt": "Ambassadors Cocktail photo 9"
      },
      {
        "id": "ambassadors-cocktail-10",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/011.jpg",
        "alt": "Ambassadors Cocktail photo 10"
      },
      {
        "id": "ambassadors-cocktail-11",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/012.jpg",
        "alt": "Ambassadors Cocktail photo 11"
      },
      {
        "id": "ambassadors-cocktail-12",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/013.jpg",
        "alt": "Ambassadors Cocktail photo 12"
      },
      {
        "id": "ambassadors-cocktail-13",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/014.jpg",
        "alt": "Ambassadors Cocktail photo 13"
      },
      {
        "id": "ambassadors-cocktail-14",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/015.jpg",
        "alt": "Ambassadors Cocktail photo 14"
      },
      {
        "id": "ambassadors-cocktail-15",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/016.jpg",
        "alt": "Ambassadors Cocktail photo 15"
      },
      {
        "id": "ambassadors-cocktail-16",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/018.jpg",
        "alt": "Ambassadors Cocktail photo 16"
      },
      {
        "id": "ambassadors-cocktail-17",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/019.jpg",
        "alt": "Ambassadors Cocktail photo 17"
      },
      {
        "id": "ambassadors-cocktail-18",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/020.jpg",
        "alt": "Ambassadors Cocktail photo 18"
      },
      {
        "id": "ambassadors-cocktail-19",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/022.jpg",
        "alt": "Ambassadors Cocktail photo 19"
      },
      {
        "id": "ambassadors-cocktail-20",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/024.jpg",
        "alt": "Ambassadors Cocktail photo 20"
      },
      {
        "id": "ambassadors-cocktail-21",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/026.jpg",
        "alt": "Ambassadors Cocktail photo 21"
      }
    ]
  },
  {
    "id": "award-recognition-day",
    "title": "Award & Recognition Day",
    "photoCount": 10,
    "category": "Convocation",
    "coverImage": "/images/insiderun/gallery-full/award-recognition-day/001.jpg",
    "caption": "Honouring exemplary students, faculty, and distinguished partners of the university.",
    "photos": [
      {
        "id": "award-recognition-day-1",
        "src": "/images/insiderun/gallery-full/award-recognition-day/001.jpg",
        "alt": "Award & Recognition Day photo 1"
      },
      {
        "id": "award-recognition-day-2",
        "src": "/images/insiderun/gallery-full/award-recognition-day/002.jpg",
        "alt": "Award & Recognition Day photo 2"
      },
      {
        "id": "award-recognition-day-3",
        "src": "/images/insiderun/gallery-full/award-recognition-day/003.jpg",
        "alt": "Award & Recognition Day photo 3"
      },
      {
        "id": "award-recognition-day-4",
        "src": "/images/insiderun/gallery-full/award-recognition-day/004.jpg",
        "alt": "Award & Recognition Day photo 4"
      },
      {
        "id": "award-recognition-day-5",
        "src": "/images/insiderun/gallery-full/award-recognition-day/005.jpg",
        "alt": "Award & Recognition Day photo 5"
      },
      {
        "id": "award-recognition-day-6",
        "src": "/images/insiderun/gallery-full/award-recognition-day/006.jpg",
        "alt": "Award & Recognition Day photo 6"
      },
      {
        "id": "award-recognition-day-7",
        "src": "/images/insiderun/gallery-full/award-recognition-day/007.jpg",
        "alt": "Award & Recognition Day photo 7"
      },
      {
        "id": "award-recognition-day-8",
        "src": "/images/insiderun/gallery-full/award-recognition-day/008.jpg",
        "alt": "Award & Recognition Day photo 8"
      },
      {
        "id": "award-recognition-day-9",
        "src": "/images/insiderun/gallery-full/award-recognition-day/009.jpg",
        "alt": "Award & Recognition Day photo 9"
      },
      {
        "id": "award-recognition-day-10",
        "src": "/images/insiderun/gallery-full/award-recognition-day/010.jpg",
        "alt": "Award & Recognition Day photo 10"
      }
    ]
  },
  {
    "id": "convocation-sports",
    "title": "Convocation Sports",
    "photoCount": 8,
    "category": "Convocation",
    "coverImage": "/images/insiderun/gallery-full/convocation-sports/001.jpg",
    "caption": "Friendly athletic competitions and team spirit across campus arenas.",
    "photos": [
      {
        "id": "convocation-sports-1",
        "src": "/images/insiderun/gallery-full/convocation-sports/001.jpg",
        "alt": "Convocation Sports photo 1"
      },
      {
        "id": "convocation-sports-2",
        "src": "/images/insiderun/gallery-full/convocation-sports/002.jpg",
        "alt": "Convocation Sports photo 2"
      },
      {
        "id": "convocation-sports-3",
        "src": "/images/insiderun/gallery-full/convocation-sports/003.jpg",
        "alt": "Convocation Sports photo 3"
      },
      {
        "id": "convocation-sports-4",
        "src": "/images/insiderun/gallery-full/convocation-sports/004.jpg",
        "alt": "Convocation Sports photo 4"
      },
      {
        "id": "convocation-sports-5",
        "src": "/images/insiderun/gallery-full/convocation-sports/005.jpg",
        "alt": "Convocation Sports photo 5"
      },
      {
        "id": "convocation-sports-6",
        "src": "/images/insiderun/gallery-full/convocation-sports/006.jpg",
        "alt": "Convocation Sports photo 6"
      },
      {
        "id": "convocation-sports-7",
        "src": "/images/insiderun/gallery-full/convocation-sports/007.jpg",
        "alt": "Convocation Sports photo 7"
      },
      {
        "id": "convocation-sports-8",
        "src": "/images/insiderun/gallery-full/convocation-sports/017.jpg",
        "alt": "Convocation Sports photo 8"
      }
    ]
  },
  {
    "id": "convocation-day",
    "title": "Convocation Day",
    "photoCount": 8,
    "category": "Convocation",
    "coverImage": "/images/insiderun/gallery-full/convocation-day/001.jpg",
    "caption": "Graduating cohorts celebrating academic excellence on Convocation Day at Ede.",
    "photos": [
      {
        "id": "convocation-day-1",
        "src": "/images/insiderun/gallery-full/convocation-day/001.jpg",
        "alt": "Convocation Day photo 1"
      },
      {
        "id": "convocation-day-2",
        "src": "/images/insiderun/gallery-full/convocation-day/002.jpg",
        "alt": "Convocation Day photo 2"
      },
      {
        "id": "convocation-day-3",
        "src": "/images/insiderun/gallery-full/convocation-day/003.jpg",
        "alt": "Convocation Day photo 3"
      },
      {
        "id": "convocation-day-4",
        "src": "/images/insiderun/gallery-full/convocation-day/004.jpg",
        "alt": "Convocation Day photo 4"
      },
      {
        "id": "convocation-day-5",
        "src": "/images/insiderun/gallery-full/convocation-day/005.jpg",
        "alt": "Convocation Day photo 5"
      },
      {
        "id": "convocation-day-6",
        "src": "/images/insiderun/gallery-full/convocation-day/006.jpg",
        "alt": "Convocation Day photo 6"
      },
      {
        "id": "convocation-day-7",
        "src": "/images/insiderun/gallery-full/convocation-day/007.jpg",
        "alt": "Convocation Day photo 7"
      },
      {
        "id": "convocation-day-8",
        "src": "/images/insiderun/gallery-full/convocation-day/008.jpg",
        "alt": "Convocation Day photo 8"
      }
    ]
  },
  {
    "id": "mgo",
    "title": "MGO Highlights",
    "photoCount": 8,
    "category": "Community",
    "coverImage": "/images/insiderun/gallery-full/mgo/001.jpg",
    "caption": "Memorable campus fellowship and community moments captured at Redeemer's University.",
    "photos": [
      {
        "id": "mgo-1",
        "src": "/images/insiderun/gallery-full/mgo/001.jpg",
        "alt": "MGO Highlights photo 1"
      },
      {
        "id": "mgo-2",
        "src": "/images/insiderun/gallery-full/mgo/002.jpg",
        "alt": "MGO Highlights photo 2"
      },
      {
        "id": "mgo-3",
        "src": "/images/insiderun/gallery-full/mgo/003.jpg",
        "alt": "MGO Highlights photo 3"
      },
      {
        "id": "mgo-4",
        "src": "/images/insiderun/gallery-full/mgo/004.jpg",
        "alt": "MGO Highlights photo 4"
      },
      {
        "id": "mgo-5",
        "src": "/images/insiderun/gallery-full/mgo/005.jpg",
        "alt": "MGO Highlights photo 5"
      },
      {
        "id": "mgo-6",
        "src": "/images/insiderun/gallery-full/mgo/006.jpg",
        "alt": "MGO Highlights photo 6"
      },
      {
        "id": "mgo-7",
        "src": "/images/insiderun/gallery-full/mgo/007.jpg",
        "alt": "MGO Highlights photo 7"
      },
      {
        "id": "mgo-8",
        "src": "/images/insiderun/gallery-full/mgo/008.jpg",
        "alt": "MGO Highlights photo 8"
      }
    ]
  },
  {
    "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme",
    "title": "CGHDS Labour Migration & Decent Work Training",
    "photoCount": 11,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/001.jpg",
    "caption": "Certificated training programme by the Centre for Gender, Humanitarian and Development Studies.",
    "photos": [
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-1",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/001.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 1"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-2",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/002.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 2"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-3",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/003.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 3"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-4",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/004.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 4"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-5",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/005.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 5"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-6",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/006.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 6"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-7",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/007.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 7"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-8",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/008.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 8"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-9",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/009.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 9"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-10",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/010.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 10"
      },
      {
        "id": "cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme-11",
        "src": "/images/insiderun/gallery-full/cghds-for-labour-migration-decent-work-and-standardised-recruitment-process-a-certificated-training-programme/011.jpg",
        "alt": "CGHDS Labour Migration & Decent Work Training photo 11"
      }
    ]
  },
  {
    "id": "2023-registry-workshop-day-3",
    "title": "2023 Registry Workshop: Day 3",
    "photoCount": 21,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/001.jpg",
    "caption": "Closing sessions and group photographs from Day 3 of the 2023 Registry Workshop.",
    "photos": [
      {
        "id": "2023-registry-workshop-day-3-1",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/001.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 1"
      },
      {
        "id": "2023-registry-workshop-day-3-2",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/002.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 2"
      },
      {
        "id": "2023-registry-workshop-day-3-3",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/003.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 3"
      },
      {
        "id": "2023-registry-workshop-day-3-4",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/004.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 4"
      },
      {
        "id": "2023-registry-workshop-day-3-5",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/005.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 5"
      },
      {
        "id": "2023-registry-workshop-day-3-6",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/006.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 6"
      },
      {
        "id": "2023-registry-workshop-day-3-7",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/007.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 7"
      },
      {
        "id": "2023-registry-workshop-day-3-8",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/008.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 8"
      },
      {
        "id": "2023-registry-workshop-day-3-9",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/009.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 9"
      },
      {
        "id": "2023-registry-workshop-day-3-10",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/010.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 10"
      },
      {
        "id": "2023-registry-workshop-day-3-11",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/011.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 11"
      },
      {
        "id": "2023-registry-workshop-day-3-12",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/012.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 12"
      },
      {
        "id": "2023-registry-workshop-day-3-13",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/013.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 13"
      },
      {
        "id": "2023-registry-workshop-day-3-14",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/014.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 14"
      },
      {
        "id": "2023-registry-workshop-day-3-15",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/015.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 15"
      },
      {
        "id": "2023-registry-workshop-day-3-16",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/016.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 16"
      },
      {
        "id": "2023-registry-workshop-day-3-17",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/017.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 17"
      },
      {
        "id": "2023-registry-workshop-day-3-18",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/018.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 18"
      },
      {
        "id": "2023-registry-workshop-day-3-19",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/019.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 19"
      },
      {
        "id": "2023-registry-workshop-day-3-20",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/020.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 20"
      },
      {
        "id": "2023-registry-workshop-day-3-21",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-3/021.jpg",
        "alt": "2023 Registry Workshop: Day 3 photo 21"
      }
    ]
  },
  {
    "id": "2023-registry-workshop-day-2",
    "title": "2023 Registry Workshop: Day 2",
    "photoCount": 30,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/001.jpg",
    "caption": "Interactive panels and administrative training sessions from Day 2 of the 2023 Registry Workshop.",
    "photos": [
      {
        "id": "2023-registry-workshop-day-2-1",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/001.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 1"
      },
      {
        "id": "2023-registry-workshop-day-2-2",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/002.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 2"
      },
      {
        "id": "2023-registry-workshop-day-2-3",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/003.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 3"
      },
      {
        "id": "2023-registry-workshop-day-2-4",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/004.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 4"
      },
      {
        "id": "2023-registry-workshop-day-2-5",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/005.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 5"
      },
      {
        "id": "2023-registry-workshop-day-2-6",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/006.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 6"
      },
      {
        "id": "2023-registry-workshop-day-2-7",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/007.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 7"
      },
      {
        "id": "2023-registry-workshop-day-2-8",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/008.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 8"
      },
      {
        "id": "2023-registry-workshop-day-2-9",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/009.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 9"
      },
      {
        "id": "2023-registry-workshop-day-2-10",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/010.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 10"
      },
      {
        "id": "2023-registry-workshop-day-2-11",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/011.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 11"
      },
      {
        "id": "2023-registry-workshop-day-2-12",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/012.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 12"
      },
      {
        "id": "2023-registry-workshop-day-2-13",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/013.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 13"
      },
      {
        "id": "2023-registry-workshop-day-2-14",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/014.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 14"
      },
      {
        "id": "2023-registry-workshop-day-2-15",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/015.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 15"
      },
      {
        "id": "2023-registry-workshop-day-2-16",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/016.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 16"
      },
      {
        "id": "2023-registry-workshop-day-2-17",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/017.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 17"
      },
      {
        "id": "2023-registry-workshop-day-2-18",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/018.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 18"
      },
      {
        "id": "2023-registry-workshop-day-2-19",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/019.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 19"
      },
      {
        "id": "2023-registry-workshop-day-2-20",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/020.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 20"
      },
      {
        "id": "2023-registry-workshop-day-2-21",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/021.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 21"
      },
      {
        "id": "2023-registry-workshop-day-2-22",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/022.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 22"
      },
      {
        "id": "2023-registry-workshop-day-2-23",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/023.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 23"
      },
      {
        "id": "2023-registry-workshop-day-2-24",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/024.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 24"
      },
      {
        "id": "2023-registry-workshop-day-2-25",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/025.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 25"
      },
      {
        "id": "2023-registry-workshop-day-2-26",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/026.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 26"
      },
      {
        "id": "2023-registry-workshop-day-2-27",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/027.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 27"
      },
      {
        "id": "2023-registry-workshop-day-2-28",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/028.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 28"
      },
      {
        "id": "2023-registry-workshop-day-2-29",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/029.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 29"
      },
      {
        "id": "2023-registry-workshop-day-2-30",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-2/030.jpg",
        "alt": "2023 Registry Workshop: Day 2 photo 30"
      }
    ]
  },
  {
    "id": "2023-registry-workshop-day-1",
    "title": "2023 Registry Workshop: Day 1",
    "photoCount": 30,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/001.jpg",
    "caption": "Opening ceremony and keynote presentations from Day 1 of the 2023 Registry Workshop.",
    "photos": [
      {
        "id": "2023-registry-workshop-day-1-1",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/001.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 1"
      },
      {
        "id": "2023-registry-workshop-day-1-2",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/002.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 2"
      },
      {
        "id": "2023-registry-workshop-day-1-3",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/003.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 3"
      },
      {
        "id": "2023-registry-workshop-day-1-4",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/004.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 4"
      },
      {
        "id": "2023-registry-workshop-day-1-5",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/005.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 5"
      },
      {
        "id": "2023-registry-workshop-day-1-6",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/006.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 6"
      },
      {
        "id": "2023-registry-workshop-day-1-7",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/007.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 7"
      },
      {
        "id": "2023-registry-workshop-day-1-8",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/008.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 8"
      },
      {
        "id": "2023-registry-workshop-day-1-9",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/009.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 9"
      },
      {
        "id": "2023-registry-workshop-day-1-10",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/010.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 10"
      },
      {
        "id": "2023-registry-workshop-day-1-11",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/011.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 11"
      },
      {
        "id": "2023-registry-workshop-day-1-12",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/012.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 12"
      },
      {
        "id": "2023-registry-workshop-day-1-13",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/013.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 13"
      },
      {
        "id": "2023-registry-workshop-day-1-14",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/014.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 14"
      },
      {
        "id": "2023-registry-workshop-day-1-15",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/015.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 15"
      },
      {
        "id": "2023-registry-workshop-day-1-16",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/016.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 16"
      },
      {
        "id": "2023-registry-workshop-day-1-17",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/017.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 17"
      },
      {
        "id": "2023-registry-workshop-day-1-18",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/018.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 18"
      },
      {
        "id": "2023-registry-workshop-day-1-19",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/019.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 19"
      },
      {
        "id": "2023-registry-workshop-day-1-20",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/020.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 20"
      },
      {
        "id": "2023-registry-workshop-day-1-21",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/021.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 21"
      },
      {
        "id": "2023-registry-workshop-day-1-22",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/022.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 22"
      },
      {
        "id": "2023-registry-workshop-day-1-23",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/023.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 23"
      },
      {
        "id": "2023-registry-workshop-day-1-24",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/024.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 24"
      },
      {
        "id": "2023-registry-workshop-day-1-25",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/025.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 25"
      },
      {
        "id": "2023-registry-workshop-day-1-26",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/026.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 26"
      },
      {
        "id": "2023-registry-workshop-day-1-27",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/027.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 27"
      },
      {
        "id": "2023-registry-workshop-day-1-28",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/028.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 28"
      },
      {
        "id": "2023-registry-workshop-day-1-29",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/029.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 29"
      },
      {
        "id": "2023-registry-workshop-day-1-30",
        "src": "/images/insiderun/gallery-full/2023-registry-workshop-day-1/030.jpg",
        "alt": "2023 Registry Workshop: Day 1 photo 30"
      }
    ]
  },
  {
    "id": "acegid-building-phase-1-commissioning",
    "title": "ACEGID Building Phase 1 Commissioning",
    "photoCount": 29,
    "category": "Campus & Facilities",
    "coverImage": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/001.jpg",
    "caption": "Commissioning of the African Centre of Excellence for Genomics of Infectious Diseases Phase 1.",
    "photos": [
      {
        "id": "acegid-building-phase-1-commissioning-1",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/001.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 1"
      },
      {
        "id": "acegid-building-phase-1-commissioning-2",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/002.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 2"
      },
      {
        "id": "acegid-building-phase-1-commissioning-3",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/003.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 3"
      },
      {
        "id": "acegid-building-phase-1-commissioning-4",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/004.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 4"
      },
      {
        "id": "acegid-building-phase-1-commissioning-5",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/005.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 5"
      },
      {
        "id": "acegid-building-phase-1-commissioning-6",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/006.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 6"
      },
      {
        "id": "acegid-building-phase-1-commissioning-7",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/007.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 7"
      },
      {
        "id": "acegid-building-phase-1-commissioning-8",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/008.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 8"
      },
      {
        "id": "acegid-building-phase-1-commissioning-9",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/009.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 9"
      },
      {
        "id": "acegid-building-phase-1-commissioning-10",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/010.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 10"
      },
      {
        "id": "acegid-building-phase-1-commissioning-11",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/011.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 11"
      },
      {
        "id": "acegid-building-phase-1-commissioning-12",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/012.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 12"
      },
      {
        "id": "acegid-building-phase-1-commissioning-13",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/013.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 13"
      },
      {
        "id": "acegid-building-phase-1-commissioning-14",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/014.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 14"
      },
      {
        "id": "acegid-building-phase-1-commissioning-15",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/015.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 15"
      },
      {
        "id": "acegid-building-phase-1-commissioning-16",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/016.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 16"
      },
      {
        "id": "acegid-building-phase-1-commissioning-17",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/017.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 17"
      },
      {
        "id": "acegid-building-phase-1-commissioning-18",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/018.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 18"
      },
      {
        "id": "acegid-building-phase-1-commissioning-19",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/019.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 19"
      },
      {
        "id": "acegid-building-phase-1-commissioning-20",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/020.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 20"
      },
      {
        "id": "acegid-building-phase-1-commissioning-21",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/021.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 21"
      },
      {
        "id": "acegid-building-phase-1-commissioning-22",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/022.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 22"
      },
      {
        "id": "acegid-building-phase-1-commissioning-23",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/023.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 23"
      },
      {
        "id": "acegid-building-phase-1-commissioning-24",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/024.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 24"
      },
      {
        "id": "acegid-building-phase-1-commissioning-25",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/025.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 25"
      },
      {
        "id": "acegid-building-phase-1-commissioning-26",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/026.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 26"
      },
      {
        "id": "acegid-building-phase-1-commissioning-27",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/027.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 27"
      },
      {
        "id": "acegid-building-phase-1-commissioning-28",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/028.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 28"
      },
      {
        "id": "acegid-building-phase-1-commissioning-29",
        "src": "/images/insiderun/gallery-full/acegid-building-phase-1-commissioning/029.jpg",
        "alt": "ACEGID Building Phase 1 Commissioning photo 29"
      }
    ]
  },
  {
    "id": "new-hostel-commissioning",
    "title": "New Hostel Commissioning",
    "photoCount": 8,
    "category": "Campus & Facilities",
    "coverImage": "/images/insiderun/gallery-full/new-hostel-commissioning/001.jpg",
    "caption": "Opening of new modern student residential facilities on campus.",
    "photos": [
      {
        "id": "new-hostel-commissioning-1",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/001.jpg",
        "alt": "New Hostel Commissioning photo 1"
      },
      {
        "id": "new-hostel-commissioning-2",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/002.jpg",
        "alt": "New Hostel Commissioning photo 2"
      },
      {
        "id": "new-hostel-commissioning-3",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/003.jpg",
        "alt": "New Hostel Commissioning photo 3"
      },
      {
        "id": "new-hostel-commissioning-4",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/004.jpg",
        "alt": "New Hostel Commissioning photo 4"
      },
      {
        "id": "new-hostel-commissioning-5",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/005.jpg",
        "alt": "New Hostel Commissioning photo 5"
      },
      {
        "id": "new-hostel-commissioning-6",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/006.jpg",
        "alt": "New Hostel Commissioning photo 6"
      },
      {
        "id": "new-hostel-commissioning-7",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/007.jpg",
        "alt": "New Hostel Commissioning photo 7"
      },
      {
        "id": "new-hostel-commissioning-8",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/008.jpg",
        "alt": "New Hostel Commissioning photo 8"
      }
    ]
  },
  {
    "id": "registrar-sendforth-2",
    "title": "Registrar Sendforth",
    "photoCount": 8,
    "category": "Leadership",
    "coverImage": "/images/insiderun/gallery-full/registrar-sendforth-2/001.jpg",
    "caption": "Appreciation ceremony celebrating years of dedicated administrative service.",
    "photos": [
      {
        "id": "registrar-sendforth-2-1",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/001.jpg",
        "alt": "Registrar Sendforth photo 1"
      },
      {
        "id": "registrar-sendforth-2-2",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/002.jpg",
        "alt": "Registrar Sendforth photo 2"
      },
      {
        "id": "registrar-sendforth-2-3",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/003.jpg",
        "alt": "Registrar Sendforth photo 3"
      },
      {
        "id": "registrar-sendforth-2-4",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/004.jpg",
        "alt": "Registrar Sendforth photo 4"
      },
      {
        "id": "registrar-sendforth-2-5",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/005.jpg",
        "alt": "Registrar Sendforth photo 5"
      },
      {
        "id": "registrar-sendforth-2-6",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/006.jpg",
        "alt": "Registrar Sendforth photo 6"
      },
      {
        "id": "registrar-sendforth-2-7",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/007.jpg",
        "alt": "Registrar Sendforth photo 7"
      },
      {
        "id": "registrar-sendforth-2-8",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/008.jpg",
        "alt": "Registrar Sendforth photo 8"
      }
    ]
  },
  {
    "id": "alumni-endowment",
    "title": "Alumni Endowment",
    "photoCount": 29,
    "category": "Community",
    "coverImage": "/images/insiderun/gallery-full/alumni-endowment/001.jpg",
    "caption": "Redeemer's University alumni giving back to support future generations of students.",
    "photos": [
      {
        "id": "alumni-endowment-1",
        "src": "/images/insiderun/gallery-full/alumni-endowment/001.jpg",
        "alt": "Alumni Endowment photo 1"
      },
      {
        "id": "alumni-endowment-2",
        "src": "/images/insiderun/gallery-full/alumni-endowment/002.jpg",
        "alt": "Alumni Endowment photo 2"
      },
      {
        "id": "alumni-endowment-3",
        "src": "/images/insiderun/gallery-full/alumni-endowment/003.jpg",
        "alt": "Alumni Endowment photo 3"
      },
      {
        "id": "alumni-endowment-4",
        "src": "/images/insiderun/gallery-full/alumni-endowment/004.jpg",
        "alt": "Alumni Endowment photo 4"
      },
      {
        "id": "alumni-endowment-5",
        "src": "/images/insiderun/gallery-full/alumni-endowment/005.jpg",
        "alt": "Alumni Endowment photo 5"
      },
      {
        "id": "alumni-endowment-6",
        "src": "/images/insiderun/gallery-full/alumni-endowment/006.jpg",
        "alt": "Alumni Endowment photo 6"
      },
      {
        "id": "alumni-endowment-7",
        "src": "/images/insiderun/gallery-full/alumni-endowment/007.jpg",
        "alt": "Alumni Endowment photo 7"
      },
      {
        "id": "alumni-endowment-8",
        "src": "/images/insiderun/gallery-full/alumni-endowment/008.jpg",
        "alt": "Alumni Endowment photo 8"
      },
      {
        "id": "alumni-endowment-9",
        "src": "/images/insiderun/gallery-full/alumni-endowment/009.jpg",
        "alt": "Alumni Endowment photo 9"
      },
      {
        "id": "alumni-endowment-10",
        "src": "/images/insiderun/gallery-full/alumni-endowment/010.jpg",
        "alt": "Alumni Endowment photo 10"
      },
      {
        "id": "alumni-endowment-11",
        "src": "/images/insiderun/gallery-full/alumni-endowment/011.jpg",
        "alt": "Alumni Endowment photo 11"
      },
      {
        "id": "alumni-endowment-12",
        "src": "/images/insiderun/gallery-full/alumni-endowment/012.jpg",
        "alt": "Alumni Endowment photo 12"
      },
      {
        "id": "alumni-endowment-13",
        "src": "/images/insiderun/gallery-full/alumni-endowment/013.jpg",
        "alt": "Alumni Endowment photo 13"
      },
      {
        "id": "alumni-endowment-14",
        "src": "/images/insiderun/gallery-full/alumni-endowment/014.jpg",
        "alt": "Alumni Endowment photo 14"
      },
      {
        "id": "alumni-endowment-15",
        "src": "/images/insiderun/gallery-full/alumni-endowment/015.jpg",
        "alt": "Alumni Endowment photo 15"
      },
      {
        "id": "alumni-endowment-16",
        "src": "/images/insiderun/gallery-full/alumni-endowment/016.jpg",
        "alt": "Alumni Endowment photo 16"
      },
      {
        "id": "alumni-endowment-17",
        "src": "/images/insiderun/gallery-full/alumni-endowment/017.jpg",
        "alt": "Alumni Endowment photo 17"
      },
      {
        "id": "alumni-endowment-18",
        "src": "/images/insiderun/gallery-full/alumni-endowment/018.jpg",
        "alt": "Alumni Endowment photo 18"
      },
      {
        "id": "alumni-endowment-19",
        "src": "/images/insiderun/gallery-full/alumni-endowment/019.jpg",
        "alt": "Alumni Endowment photo 19"
      },
      {
        "id": "alumni-endowment-20",
        "src": "/images/insiderun/gallery-full/alumni-endowment/020.jpg",
        "alt": "Alumni Endowment photo 20"
      },
      {
        "id": "alumni-endowment-21",
        "src": "/images/insiderun/gallery-full/alumni-endowment/021.jpg",
        "alt": "Alumni Endowment photo 21"
      },
      {
        "id": "alumni-endowment-22",
        "src": "/images/insiderun/gallery-full/alumni-endowment/022.jpg",
        "alt": "Alumni Endowment photo 22"
      },
      {
        "id": "alumni-endowment-23",
        "src": "/images/insiderun/gallery-full/alumni-endowment/023.jpg",
        "alt": "Alumni Endowment photo 23"
      },
      {
        "id": "alumni-endowment-24",
        "src": "/images/insiderun/gallery-full/alumni-endowment/024.jpg",
        "alt": "Alumni Endowment photo 24"
      },
      {
        "id": "alumni-endowment-25",
        "src": "/images/insiderun/gallery-full/alumni-endowment/025.jpg",
        "alt": "Alumni Endowment photo 25"
      },
      {
        "id": "alumni-endowment-26",
        "src": "/images/insiderun/gallery-full/alumni-endowment/026.jpg",
        "alt": "Alumni Endowment photo 26"
      },
      {
        "id": "alumni-endowment-27",
        "src": "/images/insiderun/gallery-full/alumni-endowment/027.jpg",
        "alt": "Alumni Endowment photo 27"
      },
      {
        "id": "alumni-endowment-28",
        "src": "/images/insiderun/gallery-full/alumni-endowment/028.jpg",
        "alt": "Alumni Endowment photo 28"
      },
      {
        "id": "alumni-endowment-29",
        "src": "/images/insiderun/gallery-full/alumni-endowment/029.jpg",
        "alt": "Alumni Endowment photo 29"
      }
    ]
  },
  {
    "id": "centre-for-gender-humanitarian-and-development-studies",
    "title": "Centre for Gender, Humanitarian & Development Studies",
    "photoCount": 18,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/001.jpg",
    "caption": "Programmes, workshops, and outreach activities hosted by CGHDS.",
    "photos": [
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-1",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/001.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 1"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-2",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/002.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 2"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-3",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/003.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 3"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-4",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/004.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 4"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-5",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/005.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 5"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-6",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/006.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 6"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-7",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/007.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 7"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-8",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/008.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 8"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-9",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/009.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 9"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-10",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/010.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 10"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-11",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/011.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 11"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-12",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/012.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 12"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-13",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/013.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 13"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-14",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/014.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 14"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-15",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/015.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 15"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-16",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/016.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 16"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-17",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/017.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 17"
      },
      {
        "id": "centre-for-gender-humanitarian-and-development-studies-18",
        "src": "/images/insiderun/gallery-full/centre-for-gender-humanitarian-and-development-studies/018.jpg",
        "alt": "Centre for Gender, Humanitarian & Development Studies photo 18"
      }
    ]
  },
  {
    "id": "induction-of-nursing-students",
    "title": "Induction of Nursing Students",
    "photoCount": 8,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/induction-of-nursing-students/001.jpg",
    "caption": "Nursing inductees celebrating with lecturers and proud families at their induction ceremony.",
    "photos": [
      {
        "id": "induction-of-nursing-students-1",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/001.jpg",
        "alt": "Induction of Nursing Students photo 1"
      },
      {
        "id": "induction-of-nursing-students-2",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/002.jpg",
        "alt": "Induction of Nursing Students photo 2"
      },
      {
        "id": "induction-of-nursing-students-3",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/003.jpg",
        "alt": "Induction of Nursing Students photo 3"
      },
      {
        "id": "induction-of-nursing-students-4",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/004.jpg",
        "alt": "Induction of Nursing Students photo 4"
      },
      {
        "id": "induction-of-nursing-students-5",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/005.jpg",
        "alt": "Induction of Nursing Students photo 5"
      },
      {
        "id": "induction-of-nursing-students-6",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/006.jpg",
        "alt": "Induction of Nursing Students photo 6"
      },
      {
        "id": "induction-of-nursing-students-7",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/007.jpg",
        "alt": "Induction of Nursing Students photo 7"
      },
      {
        "id": "induction-of-nursing-students-8",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/008.jpg",
        "alt": "Induction of Nursing Students photo 8"
      }
    ]
  },
  {
    "id": "2023-academic-staff-workshop",
    "title": "2023 Academic Staff Workshop",
    "photoCount": 15,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/2023-academic-staff-workshop/001.jpg",
    "caption": "Faculty development and teaching excellence workshop for Redeemer's University academic staff.",
    "photos": [
      {
        "id": "2023-academic-staff-workshop-1",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/001.jpg",
        "alt": "2023 Academic Staff Workshop photo 1"
      },
      {
        "id": "2023-academic-staff-workshop-2",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/002.jpg",
        "alt": "2023 Academic Staff Workshop photo 2"
      },
      {
        "id": "2023-academic-staff-workshop-3",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/003.jpg",
        "alt": "2023 Academic Staff Workshop photo 3"
      },
      {
        "id": "2023-academic-staff-workshop-4",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/004.jpg",
        "alt": "2023 Academic Staff Workshop photo 4"
      },
      {
        "id": "2023-academic-staff-workshop-5",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/005.jpg",
        "alt": "2023 Academic Staff Workshop photo 5"
      },
      {
        "id": "2023-academic-staff-workshop-6",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/006.jpg",
        "alt": "2023 Academic Staff Workshop photo 6"
      },
      {
        "id": "2023-academic-staff-workshop-7",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/007.jpg",
        "alt": "2023 Academic Staff Workshop photo 7"
      },
      {
        "id": "2023-academic-staff-workshop-8",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/008.jpg",
        "alt": "2023 Academic Staff Workshop photo 8"
      },
      {
        "id": "2023-academic-staff-workshop-9",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/009.jpg",
        "alt": "2023 Academic Staff Workshop photo 9"
      },
      {
        "id": "2023-academic-staff-workshop-10",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/010.jpg",
        "alt": "2023 Academic Staff Workshop photo 10"
      },
      {
        "id": "2023-academic-staff-workshop-11",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/011.jpg",
        "alt": "2023 Academic Staff Workshop photo 11"
      },
      {
        "id": "2023-academic-staff-workshop-12",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/012.jpg",
        "alt": "2023 Academic Staff Workshop photo 12"
      },
      {
        "id": "2023-academic-staff-workshop-13",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/013.jpg",
        "alt": "2023 Academic Staff Workshop photo 13"
      },
      {
        "id": "2023-academic-staff-workshop-14",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/014.jpg",
        "alt": "2023 Academic Staff Workshop photo 14"
      },
      {
        "id": "2023-academic-staff-workshop-15",
        "src": "/images/insiderun/gallery-full/2023-academic-staff-workshop/015.jpg",
        "alt": "2023 Academic Staff Workshop photo 15"
      }
    ]
  },
  {
    "id": "tekena-tamuno-library-visits-vc",
    "title": "Tekena Tamuno Library Visits VC",
    "photoCount": 8,
    "category": "Leadership",
    "coverImage": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/001.jpg",
    "caption": "The Vice-Chancellor, Deputy Vice-Chancellor, and members of the Library Unit during a courtesy visit.",
    "photos": [
      {
        "id": "tekena-tamuno-library-visits-vc-1",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/001.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 1"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-2",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/002.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 2"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-3",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/003.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 3"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-4",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/004.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 4"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-5",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/005.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 5"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-6",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/006.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 6"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-7",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/007.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 7"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-8",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/008.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 8"
      }
    ]
  },
  {
    "id": "bursary-week-catch-them-young",
    "title": "Bursary Week: Catch Them Young",
    "photoCount": 16,
    "category": "Community",
    "coverImage": "/images/insiderun/gallery-full/bursary-week-catch-them-young/001.jpg",
    "caption": "Outreach and financial literacy engagement with visiting secondary school students during Bursary Week.",
    "photos": [
      {
        "id": "bursary-week-catch-them-young-1",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/001.jpg",
        "alt": "Bursary Week: Catch Them Young photo 1"
      },
      {
        "id": "bursary-week-catch-them-young-2",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/002.jpg",
        "alt": "Bursary Week: Catch Them Young photo 2"
      },
      {
        "id": "bursary-week-catch-them-young-3",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/003.jpg",
        "alt": "Bursary Week: Catch Them Young photo 3"
      },
      {
        "id": "bursary-week-catch-them-young-4",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/004.jpg",
        "alt": "Bursary Week: Catch Them Young photo 4"
      },
      {
        "id": "bursary-week-catch-them-young-5",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/005.jpg",
        "alt": "Bursary Week: Catch Them Young photo 5"
      },
      {
        "id": "bursary-week-catch-them-young-6",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/006.jpg",
        "alt": "Bursary Week: Catch Them Young photo 6"
      },
      {
        "id": "bursary-week-catch-them-young-7",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/007.jpg",
        "alt": "Bursary Week: Catch Them Young photo 7"
      },
      {
        "id": "bursary-week-catch-them-young-8",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/008.jpg",
        "alt": "Bursary Week: Catch Them Young photo 8"
      },
      {
        "id": "bursary-week-catch-them-young-9",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/009.jpg",
        "alt": "Bursary Week: Catch Them Young photo 9"
      },
      {
        "id": "bursary-week-catch-them-young-10",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/010.jpg",
        "alt": "Bursary Week: Catch Them Young photo 10"
      },
      {
        "id": "bursary-week-catch-them-young-11",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/011.jpg",
        "alt": "Bursary Week: Catch Them Young photo 11"
      },
      {
        "id": "bursary-week-catch-them-young-12",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/012.jpg",
        "alt": "Bursary Week: Catch Them Young photo 12"
      },
      {
        "id": "bursary-week-catch-them-young-13",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/014.jpg",
        "alt": "Bursary Week: Catch Them Young photo 13"
      },
      {
        "id": "bursary-week-catch-them-young-14",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/015.jpg",
        "alt": "Bursary Week: Catch Them Young photo 14"
      },
      {
        "id": "bursary-week-catch-them-young-15",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/016.jpg",
        "alt": "Bursary Week: Catch Them Young photo 15"
      },
      {
        "id": "bursary-week-catch-them-young-16",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/017.jpg",
        "alt": "Bursary Week: Catch Them Young photo 16"
      }
    ]
  },
  {
    "id": "bursary-week-in-pictures",
    "title": "Bursary Week in Pictures",
    "photoCount": 18,
    "category": "Community",
    "coverImage": "/images/insiderun/gallery-full/bursary-week-in-pictures/001.jpg",
    "caption": "Community outreach, seminars, and secondary school award recipients during Bursary Week.",
    "photos": [
      {
        "id": "bursary-week-in-pictures-1",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/001.jpg",
        "alt": "Bursary Week in Pictures photo 1"
      },
      {
        "id": "bursary-week-in-pictures-2",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/002.jpg",
        "alt": "Bursary Week in Pictures photo 2"
      },
      {
        "id": "bursary-week-in-pictures-3",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/004.jpg",
        "alt": "Bursary Week in Pictures photo 3"
      },
      {
        "id": "bursary-week-in-pictures-4",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/005.jpg",
        "alt": "Bursary Week in Pictures photo 4"
      },
      {
        "id": "bursary-week-in-pictures-5",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/006.jpg",
        "alt": "Bursary Week in Pictures photo 5"
      },
      {
        "id": "bursary-week-in-pictures-6",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/008.jpg",
        "alt": "Bursary Week in Pictures photo 6"
      },
      {
        "id": "bursary-week-in-pictures-7",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/009.jpg",
        "alt": "Bursary Week in Pictures photo 7"
      },
      {
        "id": "bursary-week-in-pictures-8",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/010.jpg",
        "alt": "Bursary Week in Pictures photo 8"
      },
      {
        "id": "bursary-week-in-pictures-9",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/011.jpg",
        "alt": "Bursary Week in Pictures photo 9"
      },
      {
        "id": "bursary-week-in-pictures-10",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/012.jpg",
        "alt": "Bursary Week in Pictures photo 10"
      },
      {
        "id": "bursary-week-in-pictures-11",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/013.jpg",
        "alt": "Bursary Week in Pictures photo 11"
      },
      {
        "id": "bursary-week-in-pictures-12",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/014.jpg",
        "alt": "Bursary Week in Pictures photo 12"
      },
      {
        "id": "bursary-week-in-pictures-13",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/015.jpg",
        "alt": "Bursary Week in Pictures photo 13"
      },
      {
        "id": "bursary-week-in-pictures-14",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/016.jpg",
        "alt": "Bursary Week in Pictures photo 14"
      },
      {
        "id": "bursary-week-in-pictures-15",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/017.jpg",
        "alt": "Bursary Week in Pictures photo 15"
      },
      {
        "id": "bursary-week-in-pictures-16",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/018.jpg",
        "alt": "Bursary Week in Pictures photo 16"
      },
      {
        "id": "bursary-week-in-pictures-17",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/019.jpg",
        "alt": "Bursary Week in Pictures photo 17"
      },
      {
        "id": "bursary-week-in-pictures-18",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/020.jpg",
        "alt": "Bursary Week in Pictures photo 18"
      }
    ]
  },
  {
    "id": "vcs-60th-birthday",
    "title": "Vice-Chancellor's 60th Birthday",
    "photoCount": 8,
    "category": "Leadership",
    "coverImage": "/images/insiderun/gallery-full/vcs-60th-birthday/001.jpg",
    "caption": "Thanksgiving and celebration marking the 60th birthday milestone of the Vice-Chancellor.",
    "photos": [
      {
        "id": "vcs-60th-birthday-1",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/001.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 1"
      },
      {
        "id": "vcs-60th-birthday-2",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/002.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 2"
      },
      {
        "id": "vcs-60th-birthday-3",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/003.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 3"
      },
      {
        "id": "vcs-60th-birthday-4",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/004.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 4"
      },
      {
        "id": "vcs-60th-birthday-5",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/005.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 5"
      },
      {
        "id": "vcs-60th-birthday-6",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/006.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 6"
      },
      {
        "id": "vcs-60th-birthday-7",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/007.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 7"
      },
      {
        "id": "vcs-60th-birthday-8",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/008.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 8"
      }
    ]
  },
  {
    "id": "registry-workshop-day-3",
    "title": "Registry Workshop: Day 3",
    "photoCount": 8,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/registry-workshop-day-3/001.jpg",
    "caption": "Final sessions, certificate presentations, and reflections from Day 3 of the Registry Workshop.",
    "photos": [
      {
        "id": "registry-workshop-day-3-1",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/001.jpg",
        "alt": "Registry Workshop: Day 3 photo 1"
      },
      {
        "id": "registry-workshop-day-3-2",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/002.jpg",
        "alt": "Registry Workshop: Day 3 photo 2"
      },
      {
        "id": "registry-workshop-day-3-3",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/003.jpg",
        "alt": "Registry Workshop: Day 3 photo 3"
      },
      {
        "id": "registry-workshop-day-3-4",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/004.jpg",
        "alt": "Registry Workshop: Day 3 photo 4"
      },
      {
        "id": "registry-workshop-day-3-5",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/005.jpg",
        "alt": "Registry Workshop: Day 3 photo 5"
      },
      {
        "id": "registry-workshop-day-3-6",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/006.jpg",
        "alt": "Registry Workshop: Day 3 photo 6"
      },
      {
        "id": "registry-workshop-day-3-7",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/007.jpg",
        "alt": "Registry Workshop: Day 3 photo 7"
      },
      {
        "id": "registry-workshop-day-3-8",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/008.jpg",
        "alt": "Registry Workshop: Day 3 photo 8"
      }
    ]
  },
  {
    "id": "registry-workshop-day-2",
    "title": "Registry Workshop: Day 2",
    "photoCount": 8,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/registry-workshop-day-2/001.jpg",
    "caption": "Administrative excellence workshops and group discussions from Day 2 of the Registry Workshop.",
    "photos": [
      {
        "id": "registry-workshop-day-2-1",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/001.jpg",
        "alt": "Registry Workshop: Day 2 photo 1"
      },
      {
        "id": "registry-workshop-day-2-2",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/002.jpg",
        "alt": "Registry Workshop: Day 2 photo 2"
      },
      {
        "id": "registry-workshop-day-2-3",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/003.jpg",
        "alt": "Registry Workshop: Day 2 photo 3"
      },
      {
        "id": "registry-workshop-day-2-4",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/004.jpg",
        "alt": "Registry Workshop: Day 2 photo 4"
      },
      {
        "id": "registry-workshop-day-2-5",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/005.jpg",
        "alt": "Registry Workshop: Day 2 photo 5"
      },
      {
        "id": "registry-workshop-day-2-6",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/006.jpg",
        "alt": "Registry Workshop: Day 2 photo 6"
      },
      {
        "id": "registry-workshop-day-2-7",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/007.jpg",
        "alt": "Registry Workshop: Day 2 photo 7"
      },
      {
        "id": "registry-workshop-day-2-8",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/082.jpg",
        "alt": "Registry Workshop: Day 2 photo 8"
      }
    ]
  },
  {
    "id": "registry-workshop-day-1",
    "title": "Registry Workshop: Day 1",
    "photoCount": 8,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/registry-workshop-day-1/001.jpg",
    "caption": "Opening keynote and capacity-building sessions from Day 1 of the Registry Workshop.",
    "photos": [
      {
        "id": "registry-workshop-day-1-1",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/001.jpg",
        "alt": "Registry Workshop: Day 1 photo 1"
      },
      {
        "id": "registry-workshop-day-1-2",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/002.jpg",
        "alt": "Registry Workshop: Day 1 photo 2"
      },
      {
        "id": "registry-workshop-day-1-3",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/003.jpg",
        "alt": "Registry Workshop: Day 1 photo 3"
      },
      {
        "id": "registry-workshop-day-1-4",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/004.jpg",
        "alt": "Registry Workshop: Day 1 photo 4"
      },
      {
        "id": "registry-workshop-day-1-5",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/005.jpg",
        "alt": "Registry Workshop: Day 1 photo 5"
      },
      {
        "id": "registry-workshop-day-1-6",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/006.jpg",
        "alt": "Registry Workshop: Day 1 photo 6"
      },
      {
        "id": "registry-workshop-day-1-7",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/007.jpg",
        "alt": "Registry Workshop: Day 1 photo 7"
      },
      {
        "id": "registry-workshop-day-1-8",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/091.jpg",
        "alt": "Registry Workshop: Day 1 photo 8"
      }
    ]
  },
  {
    "id": "others",
    "title": "Campus Highlights & Special Moments",
    "photoCount": 8,
    "category": "Community",
    "coverImage": "/images/insiderun/gallery-full/others/001.jpg",
    "caption": "Selected snapshots of everyday campus life, visitors, and university milestones at Ede.",
    "photos": [
      {
        "id": "others-1",
        "src": "/images/insiderun/gallery-full/others/001.jpg",
        "alt": "Campus Highlights & Special Moments photo 1"
      },
      {
        "id": "others-2",
        "src": "/images/insiderun/gallery-full/others/002.jpg",
        "alt": "Campus Highlights & Special Moments photo 2"
      },
      {
        "id": "others-3",
        "src": "/images/insiderun/gallery-full/others/003.jpg",
        "alt": "Campus Highlights & Special Moments photo 3"
      },
      {
        "id": "others-4",
        "src": "/images/insiderun/gallery-full/others/004.jpg",
        "alt": "Campus Highlights & Special Moments photo 4"
      },
      {
        "id": "others-5",
        "src": "/images/insiderun/gallery-full/others/005.jpg",
        "alt": "Campus Highlights & Special Moments photo 5"
      },
      {
        "id": "others-6",
        "src": "/images/insiderun/gallery-full/others/006.jpg",
        "alt": "Campus Highlights & Special Moments photo 6"
      },
      {
        "id": "others-7",
        "src": "/images/insiderun/gallery-full/others/007.jpg",
        "alt": "Campus Highlights & Special Moments photo 7"
      },
      {
        "id": "others-8",
        "src": "/images/insiderun/gallery-full/others/016.jpg",
        "alt": "Campus Highlights & Special Moments photo 8"
      }
    ]
  },
  {
    "id": "visit-to-the-nigerian-army",
    "title": "Courtesy Visit to the Nigerian Army",
    "photoCount": 1,
    "category": "Leadership",
    "coverImage": "/images/insiderun/gallery-full/visit-to-the-nigerian-army/001.jpg",
    "caption": "University leadership during an official courtesy visit to the Nigerian Army.",
    "photos": [
      {
        "id": "visit-to-the-nigerian-army-1",
        "src": "/images/insiderun/gallery-full/visit-to-the-nigerian-army/001.jpg",
        "alt": "Courtesy Visit to the Nigerian Army photo 1"
      }
    ]
  },
  {
    "id": "special-workshop-for-academic-staff",
    "title": "Special Workshop for Academic Staff",
    "photoCount": 5,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/special-workshop-for-academic-staff/001.jpg",
    "caption": "Dedicated capacity-building and curriculum enhancement workshop for academic staff.",
    "photos": [
      {
        "id": "special-workshop-for-academic-staff-1",
        "src": "/images/insiderun/gallery-full/special-workshop-for-academic-staff/001.jpg",
        "alt": "Special Workshop for Academic Staff photo 1"
      },
      {
        "id": "special-workshop-for-academic-staff-2",
        "src": "/images/insiderun/gallery-full/special-workshop-for-academic-staff/002.jpg",
        "alt": "Special Workshop for Academic Staff photo 2"
      },
      {
        "id": "special-workshop-for-academic-staff-3",
        "src": "/images/insiderun/gallery-full/special-workshop-for-academic-staff/003.jpg",
        "alt": "Special Workshop for Academic Staff photo 3"
      },
      {
        "id": "special-workshop-for-academic-staff-4",
        "src": "/images/insiderun/gallery-full/special-workshop-for-academic-staff/004.jpg",
        "alt": "Special Workshop for Academic Staff photo 4"
      },
      {
        "id": "special-workshop-for-academic-staff-5",
        "src": "/images/insiderun/gallery-full/special-workshop-for-academic-staff/005.jpg",
        "alt": "Special Workshop for Academic Staff photo 5"
      }
    ]
  },
  {
    "id": "sod-turning-of-lecture-theatre",
    "title": "Sod Turning of Lecture Theatre",
    "photoCount": 4,
    "category": "Campus & Facilities",
    "coverImage": "/images/insiderun/gallery-full/sod-turning-of-lecture-theatre/001.jpg",
    "caption": "Groundbreaking and sod-turning ceremony for a new university lecture theatre.",
    "photos": [
      {
        "id": "sod-turning-of-lecture-theatre-1",
        "src": "/images/insiderun/gallery-full/sod-turning-of-lecture-theatre/001.jpg",
        "alt": "Sod Turning of Lecture Theatre photo 1"
      },
      {
        "id": "sod-turning-of-lecture-theatre-2",
        "src": "/images/insiderun/gallery-full/sod-turning-of-lecture-theatre/002.jpg",
        "alt": "Sod Turning of Lecture Theatre photo 2"
      },
      {
        "id": "sod-turning-of-lecture-theatre-3",
        "src": "/images/insiderun/gallery-full/sod-turning-of-lecture-theatre/003.jpg",
        "alt": "Sod Turning of Lecture Theatre photo 3"
      },
      {
        "id": "sod-turning-of-lecture-theatre-4",
        "src": "/images/insiderun/gallery-full/sod-turning-of-lecture-theatre/004.jpg",
        "alt": "Sod Turning of Lecture Theatre photo 4"
      }
    ]
  },
  {
    "id": "service-of-songs-for-adedeji-adeyemi",
    "title": "Service of Songs for Adedeji Adeyemi",
    "photoCount": 8,
    "category": "Community",
    "coverImage": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/001.jpg",
    "caption": "Tribute and Service of Songs celebrating the life and legacy of Adedeji Adeyemi.",
    "photos": [
      {
        "id": "service-of-songs-for-adedeji-adeyemi-1",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/001.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 1"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-2",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/002.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 2"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-3",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/003.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 3"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-4",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/006.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 4"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-5",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/010.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 5"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-6",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/011.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 6"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-7",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/012.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 7"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-8",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/016.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 8"
      }
    ]
  },
  {
    "id": "seap-empowerment-program-2022",
    "title": "SEAP Empowerment Program 2022",
    "photoCount": 8,
    "category": "Community",
    "coverImage": "/images/insiderun/gallery-full/seap-empowerment-program-2022/001.jpg",
    "caption": "Community empowerment and youth support programme hosted in partnership with SEAP in 2022.",
    "photos": [
      {
        "id": "seap-empowerment-program-2022-1",
        "src": "/images/insiderun/gallery-full/seap-empowerment-program-2022/001.jpg",
        "alt": "SEAP Empowerment Program 2022 photo 1"
      },
      {
        "id": "seap-empowerment-program-2022-2",
        "src": "/images/insiderun/gallery-full/seap-empowerment-program-2022/002.jpg",
        "alt": "SEAP Empowerment Program 2022 photo 2"
      },
      {
        "id": "seap-empowerment-program-2022-3",
        "src": "/images/insiderun/gallery-full/seap-empowerment-program-2022/003.jpg",
        "alt": "SEAP Empowerment Program 2022 photo 3"
      },
      {
        "id": "seap-empowerment-program-2022-4",
        "src": "/images/insiderun/gallery-full/seap-empowerment-program-2022/004.jpg",
        "alt": "SEAP Empowerment Program 2022 photo 4"
      },
      {
        "id": "seap-empowerment-program-2022-5",
        "src": "/images/insiderun/gallery-full/seap-empowerment-program-2022/005.jpg",
        "alt": "SEAP Empowerment Program 2022 photo 5"
      },
      {
        "id": "seap-empowerment-program-2022-6",
        "src": "/images/insiderun/gallery-full/seap-empowerment-program-2022/006.jpg",
        "alt": "SEAP Empowerment Program 2022 photo 6"
      },
      {
        "id": "seap-empowerment-program-2022-7",
        "src": "/images/insiderun/gallery-full/seap-empowerment-program-2022/007.jpg",
        "alt": "SEAP Empowerment Program 2022 photo 7"
      },
      {
        "id": "seap-empowerment-program-2022-8",
        "src": "/images/insiderun/gallery-full/seap-empowerment-program-2022/008.jpg",
        "alt": "SEAP Empowerment Program 2022 photo 8"
      }
    ]
  },
  {
    "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022",
    "title": "Church History Research Room Commissioning (2022)",
    "photoCount": 16,
    "category": "Campus & Facilities",
    "coverImage": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/002.jpg",
    "caption": "Public lecture and commissioning of the Church History Research Room in honour of Pastor E.A. Adeboye.",
    "photos": [
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-1",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/002.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 1"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-2",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/003.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 2"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-3",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/004.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 3"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-4",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/005.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 4"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-5",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/006.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 5"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-6",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/007.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 6"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-7",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/008.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 7"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-8",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/009.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 8"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-9",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/010.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 9"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-10",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/011.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 10"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-11",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/012.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 11"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-12",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/013.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 12"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-13",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/014.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 13"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-14",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/015.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 14"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-15",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/016.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 15"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-16",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/017.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 16"
      }
    ]
  },
  {
    "id": "professor-yerima-at-65",
    "title": "Professor Ahmed Yerima at 65",
    "photoCount": 10,
    "category": "Leadership",
    "coverImage": "/images/insiderun/gallery-full/professor-yerima-at-65/001.jpg",
    "caption": "Celebrating the 65th birthday and literary legacy of acclaimed playwright Professor Ahmed Yerima.",
    "photos": [
      {
        "id": "professor-yerima-at-65-1",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/001.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 1"
      },
      {
        "id": "professor-yerima-at-65-2",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/002.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 2"
      },
      {
        "id": "professor-yerima-at-65-3",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/003.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 3"
      },
      {
        "id": "professor-yerima-at-65-4",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/004.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 4"
      },
      {
        "id": "professor-yerima-at-65-5",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/005.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 5"
      },
      {
        "id": "professor-yerima-at-65-6",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/006.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 6"
      },
      {
        "id": "professor-yerima-at-65-7",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/007.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 7"
      },
      {
        "id": "professor-yerima-at-65-8",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/008.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 8"
      },
      {
        "id": "professor-yerima-at-65-9",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/009.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 9"
      },
      {
        "id": "professor-yerima-at-65-10",
        "src": "/images/insiderun/gallery-full/professor-yerima-at-65/010.jpg",
        "alt": "Professor Ahmed Yerima at 65 photo 10"
      }
    ]
  },
  {
    "id": "prof-tomori-at-acegid",
    "title": "Prof. Tomori at ACEGID",
    "photoCount": 8,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/prof-tomori-at-acegid/001.jpg",
    "caption": "Pioneer Vice-Chancellor Prof. Oyewale Tomori mentoring young researchers at ACEGID.",
    "photos": [
      {
        "id": "prof-tomori-at-acegid-1",
        "src": "/images/insiderun/gallery-full/prof-tomori-at-acegid/001.jpg",
        "alt": "Prof. Tomori at ACEGID photo 1"
      },
      {
        "id": "prof-tomori-at-acegid-2",
        "src": "/images/insiderun/gallery-full/prof-tomori-at-acegid/002.jpg",
        "alt": "Prof. Tomori at ACEGID photo 2"
      },
      {
        "id": "prof-tomori-at-acegid-3",
        "src": "/images/insiderun/gallery-full/prof-tomori-at-acegid/003.jpg",
        "alt": "Prof. Tomori at ACEGID photo 3"
      },
      {
        "id": "prof-tomori-at-acegid-4",
        "src": "/images/insiderun/gallery-full/prof-tomori-at-acegid/004.jpg",
        "alt": "Prof. Tomori at ACEGID photo 4"
      },
      {
        "id": "prof-tomori-at-acegid-5",
        "src": "/images/insiderun/gallery-full/prof-tomori-at-acegid/005.jpg",
        "alt": "Prof. Tomori at ACEGID photo 5"
      },
      {
        "id": "prof-tomori-at-acegid-6",
        "src": "/images/insiderun/gallery-full/prof-tomori-at-acegid/006.jpg",
        "alt": "Prof. Tomori at ACEGID photo 6"
      },
      {
        "id": "prof-tomori-at-acegid-7",
        "src": "/images/insiderun/gallery-full/prof-tomori-at-acegid/007.jpg",
        "alt": "Prof. Tomori at ACEGID photo 7"
      },
      {
        "id": "prof-tomori-at-acegid-8",
        "src": "/images/insiderun/gallery-full/prof-tomori-at-acegid/008.jpg",
        "alt": "Prof. Tomori at ACEGID photo 8"
      }
    ]
  },
  {
    "id": "meeting-of-secretaries",
    "title": "Meeting of Secretaries",
    "photoCount": 6,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/meeting-of-secretaries/001.jpg",
    "caption": "Administrative secretaries convening for professional alignment and service delivery.",
    "photos": [
      {
        "id": "meeting-of-secretaries-1",
        "src": "/images/insiderun/gallery-full/meeting-of-secretaries/001.jpg",
        "alt": "Meeting of Secretaries photo 1"
      },
      {
        "id": "meeting-of-secretaries-2",
        "src": "/images/insiderun/gallery-full/meeting-of-secretaries/002.jpg",
        "alt": "Meeting of Secretaries photo 2"
      },
      {
        "id": "meeting-of-secretaries-3",
        "src": "/images/insiderun/gallery-full/meeting-of-secretaries/003.jpg",
        "alt": "Meeting of Secretaries photo 3"
      },
      {
        "id": "meeting-of-secretaries-4",
        "src": "/images/insiderun/gallery-full/meeting-of-secretaries/004.jpg",
        "alt": "Meeting of Secretaries photo 4"
      },
      {
        "id": "meeting-of-secretaries-5",
        "src": "/images/insiderun/gallery-full/meeting-of-secretaries/005.jpg",
        "alt": "Meeting of Secretaries photo 5"
      },
      {
        "id": "meeting-of-secretaries-6",
        "src": "/images/insiderun/gallery-full/meeting-of-secretaries/006.jpg",
        "alt": "Meeting of Secretaries photo 6"
      }
    ]
  },
  {
    "id": "one-day-workshop-for-all-post-graduate-students-and-lecturers",
    "title": "Postgraduate Students & Lecturers Workshop",
    "photoCount": 3,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/one-day-workshop-for-all-post-graduate-students-and-lecturers/001.jpg",
    "caption": "One-day research methodology and academic mentorship workshop for postgraduate students and lecturers.",
    "photos": [
      {
        "id": "one-day-workshop-for-all-post-graduate-students-and-lecturers-1",
        "src": "/images/insiderun/gallery-full/one-day-workshop-for-all-post-graduate-students-and-lecturers/001.jpg",
        "alt": "Postgraduate Students & Lecturers Workshop photo 1"
      },
      {
        "id": "one-day-workshop-for-all-post-graduate-students-and-lecturers-2",
        "src": "/images/insiderun/gallery-full/one-day-workshop-for-all-post-graduate-students-and-lecturers/002.jpg",
        "alt": "Postgraduate Students & Lecturers Workshop photo 2"
      },
      {
        "id": "one-day-workshop-for-all-post-graduate-students-and-lecturers-3",
        "src": "/images/insiderun/gallery-full/one-day-workshop-for-all-post-graduate-students-and-lecturers/003.jpg",
        "alt": "Postgraduate Students & Lecturers Workshop photo 3"
      }
    ]
  },
  {
    "id": "law-staff-retreat",
    "title": "Faculty of Law Staff Retreat",
    "photoCount": 17,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/law-staff-retreat/001.jpg",
    "caption": "Strategic planning and collegial retreat for faculty members of the Faculty of Law.",
    "photos": [
      {
        "id": "law-staff-retreat-1",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/001.jpg",
        "alt": "Faculty of Law Staff Retreat photo 1"
      },
      {
        "id": "law-staff-retreat-2",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/002.jpg",
        "alt": "Faculty of Law Staff Retreat photo 2"
      },
      {
        "id": "law-staff-retreat-3",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/003.jpg",
        "alt": "Faculty of Law Staff Retreat photo 3"
      },
      {
        "id": "law-staff-retreat-4",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/004.jpg",
        "alt": "Faculty of Law Staff Retreat photo 4"
      },
      {
        "id": "law-staff-retreat-5",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/005.jpg",
        "alt": "Faculty of Law Staff Retreat photo 5"
      },
      {
        "id": "law-staff-retreat-6",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/006.jpg",
        "alt": "Faculty of Law Staff Retreat photo 6"
      },
      {
        "id": "law-staff-retreat-7",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/007.jpg",
        "alt": "Faculty of Law Staff Retreat photo 7"
      },
      {
        "id": "law-staff-retreat-8",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/008.jpg",
        "alt": "Faculty of Law Staff Retreat photo 8"
      },
      {
        "id": "law-staff-retreat-9",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/009.jpg",
        "alt": "Faculty of Law Staff Retreat photo 9"
      },
      {
        "id": "law-staff-retreat-10",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/010.jpg",
        "alt": "Faculty of Law Staff Retreat photo 10"
      },
      {
        "id": "law-staff-retreat-11",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/011.jpg",
        "alt": "Faculty of Law Staff Retreat photo 11"
      },
      {
        "id": "law-staff-retreat-12",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/012.jpg",
        "alt": "Faculty of Law Staff Retreat photo 12"
      },
      {
        "id": "law-staff-retreat-13",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/013.jpg",
        "alt": "Faculty of Law Staff Retreat photo 13"
      },
      {
        "id": "law-staff-retreat-14",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/014.jpg",
        "alt": "Faculty of Law Staff Retreat photo 14"
      },
      {
        "id": "law-staff-retreat-15",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/015.jpg",
        "alt": "Faculty of Law Staff Retreat photo 15"
      },
      {
        "id": "law-staff-retreat-16",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/016.jpg",
        "alt": "Faculty of Law Staff Retreat photo 16"
      },
      {
        "id": "law-staff-retreat-17",
        "src": "/images/insiderun/gallery-full/law-staff-retreat/017.jpg",
        "alt": "Faculty of Law Staff Retreat photo 17"
      }
    ]
  },
  {
    "id": "exhibition-in-commemoration-of-the-works-and-life-of-the-visitor-to-the-university",
    "title": "Exhibition Honouring the Visitor",
    "photoCount": 3,
    "category": "Community",
    "coverImage": "/images/insiderun/gallery-full/exhibition-in-commemoration-of-the-works-and-life-of-the-visitor-to-the-university/001.jpg",
    "caption": "Special campus exhibition commemorating the life, ministry, and works of Pastor E.A. Adeboye.",
    "photos": [
      {
        "id": "exhibition-in-commemoration-of-the-works-and-life-of-the-visitor-to-the-university-1",
        "src": "/images/insiderun/gallery-full/exhibition-in-commemoration-of-the-works-and-life-of-the-visitor-to-the-university/001.jpg",
        "alt": "Exhibition Honouring the Visitor photo 1"
      },
      {
        "id": "exhibition-in-commemoration-of-the-works-and-life-of-the-visitor-to-the-university-2",
        "src": "/images/insiderun/gallery-full/exhibition-in-commemoration-of-the-works-and-life-of-the-visitor-to-the-university/002.jpg",
        "alt": "Exhibition Honouring the Visitor photo 2"
      },
      {
        "id": "exhibition-in-commemoration-of-the-works-and-life-of-the-visitor-to-the-university-3",
        "src": "/images/insiderun/gallery-full/exhibition-in-commemoration-of-the-works-and-life-of-the-visitor-to-the-university/003.jpg",
        "alt": "Exhibition Honouring the Visitor photo 3"
      }
    ]
  },
  {
    "id": "conference-of-association-of-phoneticians",
    "title": "Conference of Association of Phoneticians",
    "photoCount": 8,
    "category": "Academic & Workshops",
    "coverImage": "/images/insiderun/gallery-full/conference-of-association-of-phoneticians/001.jpg",
    "caption": "Scholars and linguists gathered at Redeemer's University for the Association of Phoneticians conference.",
    "photos": [
      {
        "id": "conference-of-association-of-phoneticians-1",
        "src": "/images/insiderun/gallery-full/conference-of-association-of-phoneticians/001.jpg",
        "alt": "Conference of Association of Phoneticians photo 1"
      },
      {
        "id": "conference-of-association-of-phoneticians-2",
        "src": "/images/insiderun/gallery-full/conference-of-association-of-phoneticians/002.jpg",
        "alt": "Conference of Association of Phoneticians photo 2"
      },
      {
        "id": "conference-of-association-of-phoneticians-3",
        "src": "/images/insiderun/gallery-full/conference-of-association-of-phoneticians/003.jpg",
        "alt": "Conference of Association of Phoneticians photo 3"
      },
      {
        "id": "conference-of-association-of-phoneticians-4",
        "src": "/images/insiderun/gallery-full/conference-of-association-of-phoneticians/004.jpg",
        "alt": "Conference of Association of Phoneticians photo 4"
      },
      {
        "id": "conference-of-association-of-phoneticians-5",
        "src": "/images/insiderun/gallery-full/conference-of-association-of-phoneticians/005.jpg",
        "alt": "Conference of Association of Phoneticians photo 5"
      },
      {
        "id": "conference-of-association-of-phoneticians-6",
        "src": "/images/insiderun/gallery-full/conference-of-association-of-phoneticians/006.jpg",
        "alt": "Conference of Association of Phoneticians photo 6"
      },
      {
        "id": "conference-of-association-of-phoneticians-7",
        "src": "/images/insiderun/gallery-full/conference-of-association-of-phoneticians/007.jpg",
        "alt": "Conference of Association of Phoneticians photo 7"
      },
      {
        "id": "conference-of-association-of-phoneticians-8",
        "src": "/images/insiderun/gallery-full/conference-of-association-of-phoneticians/008.jpg",
        "alt": "Conference of Association of Phoneticians photo 8"
      }
    ]
  },
  {
    "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall",
    "title": "Madam Abigail Olugbemi Multipurpose Hall Commissioning",
    "photoCount": 13,
    "category": "Campus & Facilities",
    "coverImage": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/001.jpg",
    "caption": "Official handover and commissioning of the Madam Abigail Olugbemi Multipurpose Hall.",
    "photos": [
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-1",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/001.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 1"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-2",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/002.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 2"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-3",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/003.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 3"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-4",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/004.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 4"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-5",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/005.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 5"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-6",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/006.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 6"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-7",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/007.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 7"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-8",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/008.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 8"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-9",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/009.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 9"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-10",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/010.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 10"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-11",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/011.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 11"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-12",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/012.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 12"
      },
      {
        "id": "commissioning-of-madam-abigail-olugbemi-multipurpose-hall-13",
        "src": "/images/insiderun/gallery-full/commissioning-of-madam-abigail-olugbemi-multipurpose-hall/013.jpg",
        "alt": "Madam Abigail Olugbemi Multipurpose Hall Commissioning photo 13"
      }
    ]
  }
];
