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
    "photoCount": 30,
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
      },
      {
        "id": "meeting-with-the-visitor-9",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/009.jpg",
        "alt": "Meeting with the Visitor photo 9"
      },
      {
        "id": "meeting-with-the-visitor-10",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/010.jpg",
        "alt": "Meeting with the Visitor photo 10"
      },
      {
        "id": "meeting-with-the-visitor-11",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/011.jpg",
        "alt": "Meeting with the Visitor photo 11"
      },
      {
        "id": "meeting-with-the-visitor-12",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/012.jpg",
        "alt": "Meeting with the Visitor photo 12"
      },
      {
        "id": "meeting-with-the-visitor-13",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/013.jpg",
        "alt": "Meeting with the Visitor photo 13"
      },
      {
        "id": "meeting-with-the-visitor-14",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/014.jpg",
        "alt": "Meeting with the Visitor photo 14"
      },
      {
        "id": "meeting-with-the-visitor-15",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/015.jpg",
        "alt": "Meeting with the Visitor photo 15"
      },
      {
        "id": "meeting-with-the-visitor-16",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/016.jpg",
        "alt": "Meeting with the Visitor photo 16"
      },
      {
        "id": "meeting-with-the-visitor-17",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/017.jpg",
        "alt": "Meeting with the Visitor photo 17"
      },
      {
        "id": "meeting-with-the-visitor-18",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/018.jpg",
        "alt": "Meeting with the Visitor photo 18"
      },
      {
        "id": "meeting-with-the-visitor-19",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/019.jpg",
        "alt": "Meeting with the Visitor photo 19"
      },
      {
        "id": "meeting-with-the-visitor-20",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/020.jpg",
        "alt": "Meeting with the Visitor photo 20"
      },
      {
        "id": "meeting-with-the-visitor-21",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/021.jpg",
        "alt": "Meeting with the Visitor photo 21"
      },
      {
        "id": "meeting-with-the-visitor-22",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/022.jpg",
        "alt": "Meeting with the Visitor photo 22"
      },
      {
        "id": "meeting-with-the-visitor-23",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/023.jpg",
        "alt": "Meeting with the Visitor photo 23"
      },
      {
        "id": "meeting-with-the-visitor-24",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/024.jpg",
        "alt": "Meeting with the Visitor photo 24"
      },
      {
        "id": "meeting-with-the-visitor-25",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/025.jpg",
        "alt": "Meeting with the Visitor photo 25"
      },
      {
        "id": "meeting-with-the-visitor-26",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/026.jpg",
        "alt": "Meeting with the Visitor photo 26"
      },
      {
        "id": "meeting-with-the-visitor-27",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/027.jpg",
        "alt": "Meeting with the Visitor photo 27"
      },
      {
        "id": "meeting-with-the-visitor-28",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/028.jpg",
        "alt": "Meeting with the Visitor photo 28"
      },
      {
        "id": "meeting-with-the-visitor-29",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/029.jpg",
        "alt": "Meeting with the Visitor photo 29"
      },
      {
        "id": "meeting-with-the-visitor-30",
        "src": "/images/insiderun/gallery-full/meeting-with-the-visitor/030.jpg",
        "alt": "Meeting with the Visitor photo 30"
      }
    ]
  },
  {
    "id": "convocation-lecture",
    "title": "Convocation Lecture",
    "photoCount": 32,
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
      },
      {
        "id": "convocation-lecture-9",
        "src": "/images/insiderun/gallery-full/convocation-lecture/009.jpg",
        "alt": "Convocation Lecture photo 9"
      },
      {
        "id": "convocation-lecture-10",
        "src": "/images/insiderun/gallery-full/convocation-lecture/010.jpg",
        "alt": "Convocation Lecture photo 10"
      },
      {
        "id": "convocation-lecture-11",
        "src": "/images/insiderun/gallery-full/convocation-lecture/011.jpg",
        "alt": "Convocation Lecture photo 11"
      },
      {
        "id": "convocation-lecture-12",
        "src": "/images/insiderun/gallery-full/convocation-lecture/012.jpg",
        "alt": "Convocation Lecture photo 12"
      },
      {
        "id": "convocation-lecture-13",
        "src": "/images/insiderun/gallery-full/convocation-lecture/013.jpg",
        "alt": "Convocation Lecture photo 13"
      },
      {
        "id": "convocation-lecture-14",
        "src": "/images/insiderun/gallery-full/convocation-lecture/014.jpg",
        "alt": "Convocation Lecture photo 14"
      },
      {
        "id": "convocation-lecture-15",
        "src": "/images/insiderun/gallery-full/convocation-lecture/015.jpg",
        "alt": "Convocation Lecture photo 15"
      },
      {
        "id": "convocation-lecture-16",
        "src": "/images/insiderun/gallery-full/convocation-lecture/016.jpg",
        "alt": "Convocation Lecture photo 16"
      },
      {
        "id": "convocation-lecture-17",
        "src": "/images/insiderun/gallery-full/convocation-lecture/017.jpg",
        "alt": "Convocation Lecture photo 17"
      },
      {
        "id": "convocation-lecture-18",
        "src": "/images/insiderun/gallery-full/convocation-lecture/018.jpg",
        "alt": "Convocation Lecture photo 18"
      },
      {
        "id": "convocation-lecture-19",
        "src": "/images/insiderun/gallery-full/convocation-lecture/019.jpg",
        "alt": "Convocation Lecture photo 19"
      },
      {
        "id": "convocation-lecture-20",
        "src": "/images/insiderun/gallery-full/convocation-lecture/020.jpg",
        "alt": "Convocation Lecture photo 20"
      },
      {
        "id": "convocation-lecture-21",
        "src": "/images/insiderun/gallery-full/convocation-lecture/021.jpg",
        "alt": "Convocation Lecture photo 21"
      },
      {
        "id": "convocation-lecture-22",
        "src": "/images/insiderun/gallery-full/convocation-lecture/022.jpg",
        "alt": "Convocation Lecture photo 22"
      },
      {
        "id": "convocation-lecture-23",
        "src": "/images/insiderun/gallery-full/convocation-lecture/023.jpg",
        "alt": "Convocation Lecture photo 23"
      },
      {
        "id": "convocation-lecture-24",
        "src": "/images/insiderun/gallery-full/convocation-lecture/024.jpg",
        "alt": "Convocation Lecture photo 24"
      },
      {
        "id": "convocation-lecture-25",
        "src": "/images/insiderun/gallery-full/convocation-lecture/025.jpg",
        "alt": "Convocation Lecture photo 25"
      },
      {
        "id": "convocation-lecture-26",
        "src": "/images/insiderun/gallery-full/convocation-lecture/026.jpg",
        "alt": "Convocation Lecture photo 26"
      },
      {
        "id": "convocation-lecture-27",
        "src": "/images/insiderun/gallery-full/convocation-lecture/027.jpg",
        "alt": "Convocation Lecture photo 27"
      },
      {
        "id": "convocation-lecture-28",
        "src": "/images/insiderun/gallery-full/convocation-lecture/028.jpg",
        "alt": "Convocation Lecture photo 28"
      },
      {
        "id": "convocation-lecture-29",
        "src": "/images/insiderun/gallery-full/convocation-lecture/029.jpg",
        "alt": "Convocation Lecture photo 29"
      },
      {
        "id": "convocation-lecture-30",
        "src": "/images/insiderun/gallery-full/convocation-lecture/030.jpg",
        "alt": "Convocation Lecture photo 30"
      },
      {
        "id": "convocation-lecture-31",
        "src": "/images/insiderun/gallery-full/convocation-lecture/031.jpg",
        "alt": "Convocation Lecture photo 31"
      },
      {
        "id": "convocation-lecture-32",
        "src": "/images/insiderun/gallery-full/convocation-lecture/032.jpg",
        "alt": "Convocation Lecture photo 32"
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
    "photoCount": 28,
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
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/007.jpg",
        "alt": "Ambassadors Cocktail photo 7"
      },
      {
        "id": "ambassadors-cocktail-8",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/008.jpg",
        "alt": "Ambassadors Cocktail photo 8"
      },
      {
        "id": "ambassadors-cocktail-9",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/009.jpg",
        "alt": "Ambassadors Cocktail photo 9"
      },
      {
        "id": "ambassadors-cocktail-10",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/010.jpg",
        "alt": "Ambassadors Cocktail photo 10"
      },
      {
        "id": "ambassadors-cocktail-11",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/011.jpg",
        "alt": "Ambassadors Cocktail photo 11"
      },
      {
        "id": "ambassadors-cocktail-12",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/012.jpg",
        "alt": "Ambassadors Cocktail photo 12"
      },
      {
        "id": "ambassadors-cocktail-13",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/013.jpg",
        "alt": "Ambassadors Cocktail photo 13"
      },
      {
        "id": "ambassadors-cocktail-14",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/014.jpg",
        "alt": "Ambassadors Cocktail photo 14"
      },
      {
        "id": "ambassadors-cocktail-15",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/015.jpg",
        "alt": "Ambassadors Cocktail photo 15"
      },
      {
        "id": "ambassadors-cocktail-16",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/016.jpg",
        "alt": "Ambassadors Cocktail photo 16"
      },
      {
        "id": "ambassadors-cocktail-17",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/017.jpg",
        "alt": "Ambassadors Cocktail photo 17"
      },
      {
        "id": "ambassadors-cocktail-18",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/018.jpg",
        "alt": "Ambassadors Cocktail photo 18"
      },
      {
        "id": "ambassadors-cocktail-19",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/019.jpg",
        "alt": "Ambassadors Cocktail photo 19"
      },
      {
        "id": "ambassadors-cocktail-20",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/020.jpg",
        "alt": "Ambassadors Cocktail photo 20"
      },
      {
        "id": "ambassadors-cocktail-21",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/021.jpg",
        "alt": "Ambassadors Cocktail photo 21"
      },
      {
        "id": "ambassadors-cocktail-22",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/022.jpg",
        "alt": "Ambassadors Cocktail photo 22"
      },
      {
        "id": "ambassadors-cocktail-23",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/023.jpg",
        "alt": "Ambassadors Cocktail photo 23"
      },
      {
        "id": "ambassadors-cocktail-24",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/024.jpg",
        "alt": "Ambassadors Cocktail photo 24"
      },
      {
        "id": "ambassadors-cocktail-25",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/025.jpg",
        "alt": "Ambassadors Cocktail photo 25"
      },
      {
        "id": "ambassadors-cocktail-26",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/026.jpg",
        "alt": "Ambassadors Cocktail photo 26"
      },
      {
        "id": "ambassadors-cocktail-27",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/027.jpg",
        "alt": "Ambassadors Cocktail photo 27"
      },
      {
        "id": "ambassadors-cocktail-28",
        "src": "/images/insiderun/gallery-full/ambassadors-cocktail/028.jpg",
        "alt": "Ambassadors Cocktail photo 28"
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
    "photoCount": 28,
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
        "src": "/images/insiderun/gallery-full/convocation-sports/008.jpg",
        "alt": "Convocation Sports photo 8"
      },
      {
        "id": "convocation-sports-9",
        "src": "/images/insiderun/gallery-full/convocation-sports/009.jpg",
        "alt": "Convocation Sports photo 9"
      },
      {
        "id": "convocation-sports-10",
        "src": "/images/insiderun/gallery-full/convocation-sports/010.jpg",
        "alt": "Convocation Sports photo 10"
      },
      {
        "id": "convocation-sports-11",
        "src": "/images/insiderun/gallery-full/convocation-sports/011.jpg",
        "alt": "Convocation Sports photo 11"
      },
      {
        "id": "convocation-sports-12",
        "src": "/images/insiderun/gallery-full/convocation-sports/012.jpg",
        "alt": "Convocation Sports photo 12"
      },
      {
        "id": "convocation-sports-13",
        "src": "/images/insiderun/gallery-full/convocation-sports/013.jpg",
        "alt": "Convocation Sports photo 13"
      },
      {
        "id": "convocation-sports-14",
        "src": "/images/insiderun/gallery-full/convocation-sports/014.jpg",
        "alt": "Convocation Sports photo 14"
      },
      {
        "id": "convocation-sports-15",
        "src": "/images/insiderun/gallery-full/convocation-sports/015.jpg",
        "alt": "Convocation Sports photo 15"
      },
      {
        "id": "convocation-sports-16",
        "src": "/images/insiderun/gallery-full/convocation-sports/016.jpg",
        "alt": "Convocation Sports photo 16"
      },
      {
        "id": "convocation-sports-17",
        "src": "/images/insiderun/gallery-full/convocation-sports/017.jpg",
        "alt": "Convocation Sports photo 17"
      },
      {
        "id": "convocation-sports-18",
        "src": "/images/insiderun/gallery-full/convocation-sports/018.jpg",
        "alt": "Convocation Sports photo 18"
      },
      {
        "id": "convocation-sports-19",
        "src": "/images/insiderun/gallery-full/convocation-sports/019.jpg",
        "alt": "Convocation Sports photo 19"
      },
      {
        "id": "convocation-sports-20",
        "src": "/images/insiderun/gallery-full/convocation-sports/020.jpg",
        "alt": "Convocation Sports photo 20"
      },
      {
        "id": "convocation-sports-21",
        "src": "/images/insiderun/gallery-full/convocation-sports/021.jpg",
        "alt": "Convocation Sports photo 21"
      },
      {
        "id": "convocation-sports-22",
        "src": "/images/insiderun/gallery-full/convocation-sports/022.jpg",
        "alt": "Convocation Sports photo 22"
      },
      {
        "id": "convocation-sports-23",
        "src": "/images/insiderun/gallery-full/convocation-sports/023.jpg",
        "alt": "Convocation Sports photo 23"
      },
      {
        "id": "convocation-sports-24",
        "src": "/images/insiderun/gallery-full/convocation-sports/024.jpg",
        "alt": "Convocation Sports photo 24"
      },
      {
        "id": "convocation-sports-25",
        "src": "/images/insiderun/gallery-full/convocation-sports/025.jpg",
        "alt": "Convocation Sports photo 25"
      },
      {
        "id": "convocation-sports-26",
        "src": "/images/insiderun/gallery-full/convocation-sports/026.jpg",
        "alt": "Convocation Sports photo 26"
      },
      {
        "id": "convocation-sports-27",
        "src": "/images/insiderun/gallery-full/convocation-sports/027.jpg",
        "alt": "Convocation Sports photo 27"
      },
      {
        "id": "convocation-sports-28",
        "src": "/images/insiderun/gallery-full/convocation-sports/028.jpg",
        "alt": "Convocation Sports photo 28"
      }
    ]
  },
  {
    "id": "convocation-day",
    "title": "Convocation Day",
    "photoCount": 35,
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
      },
      {
        "id": "convocation-day-9",
        "src": "/images/insiderun/gallery-full/convocation-day/009.jpg",
        "alt": "Convocation Day photo 9"
      },
      {
        "id": "convocation-day-10",
        "src": "/images/insiderun/gallery-full/convocation-day/010.jpg",
        "alt": "Convocation Day photo 10"
      },
      {
        "id": "convocation-day-11",
        "src": "/images/insiderun/gallery-full/convocation-day/011.jpg",
        "alt": "Convocation Day photo 11"
      },
      {
        "id": "convocation-day-12",
        "src": "/images/insiderun/gallery-full/convocation-day/012.jpg",
        "alt": "Convocation Day photo 12"
      },
      {
        "id": "convocation-day-13",
        "src": "/images/insiderun/gallery-full/convocation-day/013.jpg",
        "alt": "Convocation Day photo 13"
      },
      {
        "id": "convocation-day-14",
        "src": "/images/insiderun/gallery-full/convocation-day/014.jpg",
        "alt": "Convocation Day photo 14"
      },
      {
        "id": "convocation-day-15",
        "src": "/images/insiderun/gallery-full/convocation-day/015.jpg",
        "alt": "Convocation Day photo 15"
      },
      {
        "id": "convocation-day-16",
        "src": "/images/insiderun/gallery-full/convocation-day/016.jpg",
        "alt": "Convocation Day photo 16"
      },
      {
        "id": "convocation-day-17",
        "src": "/images/insiderun/gallery-full/convocation-day/017.jpg",
        "alt": "Convocation Day photo 17"
      },
      {
        "id": "convocation-day-18",
        "src": "/images/insiderun/gallery-full/convocation-day/018.jpg",
        "alt": "Convocation Day photo 18"
      },
      {
        "id": "convocation-day-19",
        "src": "/images/insiderun/gallery-full/convocation-day/019.jpg",
        "alt": "Convocation Day photo 19"
      },
      {
        "id": "convocation-day-20",
        "src": "/images/insiderun/gallery-full/convocation-day/020.jpg",
        "alt": "Convocation Day photo 20"
      },
      {
        "id": "convocation-day-21",
        "src": "/images/insiderun/gallery-full/convocation-day/021.jpg",
        "alt": "Convocation Day photo 21"
      },
      {
        "id": "convocation-day-22",
        "src": "/images/insiderun/gallery-full/convocation-day/022.jpg",
        "alt": "Convocation Day photo 22"
      },
      {
        "id": "convocation-day-23",
        "src": "/images/insiderun/gallery-full/convocation-day/023.jpg",
        "alt": "Convocation Day photo 23"
      },
      {
        "id": "convocation-day-24",
        "src": "/images/insiderun/gallery-full/convocation-day/024.jpg",
        "alt": "Convocation Day photo 24"
      },
      {
        "id": "convocation-day-25",
        "src": "/images/insiderun/gallery-full/convocation-day/025.jpg",
        "alt": "Convocation Day photo 25"
      },
      {
        "id": "convocation-day-26",
        "src": "/images/insiderun/gallery-full/convocation-day/026.jpg",
        "alt": "Convocation Day photo 26"
      },
      {
        "id": "convocation-day-27",
        "src": "/images/insiderun/gallery-full/convocation-day/027.jpg",
        "alt": "Convocation Day photo 27"
      },
      {
        "id": "convocation-day-28",
        "src": "/images/insiderun/gallery-full/convocation-day/028.jpg",
        "alt": "Convocation Day photo 28"
      },
      {
        "id": "convocation-day-29",
        "src": "/images/insiderun/gallery-full/convocation-day/029.jpg",
        "alt": "Convocation Day photo 29"
      },
      {
        "id": "convocation-day-30",
        "src": "/images/insiderun/gallery-full/convocation-day/030.jpg",
        "alt": "Convocation Day photo 30"
      },
      {
        "id": "convocation-day-31",
        "src": "/images/insiderun/gallery-full/convocation-day/031.jpg",
        "alt": "Convocation Day photo 31"
      },
      {
        "id": "convocation-day-32",
        "src": "/images/insiderun/gallery-full/convocation-day/032.jpg",
        "alt": "Convocation Day photo 32"
      },
      {
        "id": "convocation-day-33",
        "src": "/images/insiderun/gallery-full/convocation-day/033.jpg",
        "alt": "Convocation Day photo 33"
      },
      {
        "id": "convocation-day-34",
        "src": "/images/insiderun/gallery-full/convocation-day/034.jpg",
        "alt": "Convocation Day photo 34"
      },
      {
        "id": "convocation-day-35",
        "src": "/images/insiderun/gallery-full/convocation-day/035.jpg",
        "alt": "Convocation Day photo 35"
      }
    ]
  },
  {
    "id": "mgo",
    "title": "MGO Highlights",
    "photoCount": 53,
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
      },
      {
        "id": "mgo-9",
        "src": "/images/insiderun/gallery-full/mgo/009.jpg",
        "alt": "MGO Highlights photo 9"
      },
      {
        "id": "mgo-10",
        "src": "/images/insiderun/gallery-full/mgo/010.jpg",
        "alt": "MGO Highlights photo 10"
      },
      {
        "id": "mgo-11",
        "src": "/images/insiderun/gallery-full/mgo/011.jpg",
        "alt": "MGO Highlights photo 11"
      },
      {
        "id": "mgo-12",
        "src": "/images/insiderun/gallery-full/mgo/012.jpg",
        "alt": "MGO Highlights photo 12"
      },
      {
        "id": "mgo-13",
        "src": "/images/insiderun/gallery-full/mgo/013.jpg",
        "alt": "MGO Highlights photo 13"
      },
      {
        "id": "mgo-14",
        "src": "/images/insiderun/gallery-full/mgo/014.jpg",
        "alt": "MGO Highlights photo 14"
      },
      {
        "id": "mgo-15",
        "src": "/images/insiderun/gallery-full/mgo/015.jpg",
        "alt": "MGO Highlights photo 15"
      },
      {
        "id": "mgo-16",
        "src": "/images/insiderun/gallery-full/mgo/016.jpg",
        "alt": "MGO Highlights photo 16"
      },
      {
        "id": "mgo-17",
        "src": "/images/insiderun/gallery-full/mgo/017.jpg",
        "alt": "MGO Highlights photo 17"
      },
      {
        "id": "mgo-18",
        "src": "/images/insiderun/gallery-full/mgo/018.jpg",
        "alt": "MGO Highlights photo 18"
      },
      {
        "id": "mgo-19",
        "src": "/images/insiderun/gallery-full/mgo/019.jpg",
        "alt": "MGO Highlights photo 19"
      },
      {
        "id": "mgo-20",
        "src": "/images/insiderun/gallery-full/mgo/020.jpg",
        "alt": "MGO Highlights photo 20"
      },
      {
        "id": "mgo-21",
        "src": "/images/insiderun/gallery-full/mgo/021.jpg",
        "alt": "MGO Highlights photo 21"
      },
      {
        "id": "mgo-22",
        "src": "/images/insiderun/gallery-full/mgo/022.jpg",
        "alt": "MGO Highlights photo 22"
      },
      {
        "id": "mgo-23",
        "src": "/images/insiderun/gallery-full/mgo/023.jpg",
        "alt": "MGO Highlights photo 23"
      },
      {
        "id": "mgo-24",
        "src": "/images/insiderun/gallery-full/mgo/024.jpg",
        "alt": "MGO Highlights photo 24"
      },
      {
        "id": "mgo-25",
        "src": "/images/insiderun/gallery-full/mgo/025.jpg",
        "alt": "MGO Highlights photo 25"
      },
      {
        "id": "mgo-26",
        "src": "/images/insiderun/gallery-full/mgo/026.jpg",
        "alt": "MGO Highlights photo 26"
      },
      {
        "id": "mgo-27",
        "src": "/images/insiderun/gallery-full/mgo/027.jpg",
        "alt": "MGO Highlights photo 27"
      },
      {
        "id": "mgo-28",
        "src": "/images/insiderun/gallery-full/mgo/028.jpg",
        "alt": "MGO Highlights photo 28"
      },
      {
        "id": "mgo-29",
        "src": "/images/insiderun/gallery-full/mgo/029.jpg",
        "alt": "MGO Highlights photo 29"
      },
      {
        "id": "mgo-30",
        "src": "/images/insiderun/gallery-full/mgo/030.jpg",
        "alt": "MGO Highlights photo 30"
      },
      {
        "id": "mgo-31",
        "src": "/images/insiderun/gallery-full/mgo/031.jpg",
        "alt": "MGO Highlights photo 31"
      },
      {
        "id": "mgo-32",
        "src": "/images/insiderun/gallery-full/mgo/032.jpg",
        "alt": "MGO Highlights photo 32"
      },
      {
        "id": "mgo-33",
        "src": "/images/insiderun/gallery-full/mgo/033.jpg",
        "alt": "MGO Highlights photo 33"
      },
      {
        "id": "mgo-34",
        "src": "/images/insiderun/gallery-full/mgo/034.jpg",
        "alt": "MGO Highlights photo 34"
      },
      {
        "id": "mgo-35",
        "src": "/images/insiderun/gallery-full/mgo/035.jpg",
        "alt": "MGO Highlights photo 35"
      },
      {
        "id": "mgo-36",
        "src": "/images/insiderun/gallery-full/mgo/036.jpg",
        "alt": "MGO Highlights photo 36"
      },
      {
        "id": "mgo-37",
        "src": "/images/insiderun/gallery-full/mgo/037.jpg",
        "alt": "MGO Highlights photo 37"
      },
      {
        "id": "mgo-38",
        "src": "/images/insiderun/gallery-full/mgo/038.jpg",
        "alt": "MGO Highlights photo 38"
      },
      {
        "id": "mgo-39",
        "src": "/images/insiderun/gallery-full/mgo/039.jpg",
        "alt": "MGO Highlights photo 39"
      },
      {
        "id": "mgo-40",
        "src": "/images/insiderun/gallery-full/mgo/040.jpg",
        "alt": "MGO Highlights photo 40"
      },
      {
        "id": "mgo-41",
        "src": "/images/insiderun/gallery-full/mgo/041.jpg",
        "alt": "MGO Highlights photo 41"
      },
      {
        "id": "mgo-42",
        "src": "/images/insiderun/gallery-full/mgo/042.jpg",
        "alt": "MGO Highlights photo 42"
      },
      {
        "id": "mgo-43",
        "src": "/images/insiderun/gallery-full/mgo/043.jpg",
        "alt": "MGO Highlights photo 43"
      },
      {
        "id": "mgo-44",
        "src": "/images/insiderun/gallery-full/mgo/044.jpg",
        "alt": "MGO Highlights photo 44"
      },
      {
        "id": "mgo-45",
        "src": "/images/insiderun/gallery-full/mgo/045.jpg",
        "alt": "MGO Highlights photo 45"
      },
      {
        "id": "mgo-46",
        "src": "/images/insiderun/gallery-full/mgo/046.jpg",
        "alt": "MGO Highlights photo 46"
      },
      {
        "id": "mgo-47",
        "src": "/images/insiderun/gallery-full/mgo/047.jpg",
        "alt": "MGO Highlights photo 47"
      },
      {
        "id": "mgo-48",
        "src": "/images/insiderun/gallery-full/mgo/048.jpg",
        "alt": "MGO Highlights photo 48"
      },
      {
        "id": "mgo-49",
        "src": "/images/insiderun/gallery-full/mgo/049.jpg",
        "alt": "MGO Highlights photo 49"
      },
      {
        "id": "mgo-50",
        "src": "/images/insiderun/gallery-full/mgo/050.jpg",
        "alt": "MGO Highlights photo 50"
      },
      {
        "id": "mgo-51",
        "src": "/images/insiderun/gallery-full/mgo/051.jpg",
        "alt": "MGO Highlights photo 51"
      },
      {
        "id": "mgo-52",
        "src": "/images/insiderun/gallery-full/mgo/052.jpg",
        "alt": "MGO Highlights photo 52"
      },
      {
        "id": "mgo-53",
        "src": "/images/insiderun/gallery-full/mgo/053.jpg",
        "alt": "MGO Highlights photo 53"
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
    "photoCount": 18,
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
      },
      {
        "id": "new-hostel-commissioning-9",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/009.jpg",
        "alt": "New Hostel Commissioning photo 9"
      },
      {
        "id": "new-hostel-commissioning-10",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/010.jpg",
        "alt": "New Hostel Commissioning photo 10"
      },
      {
        "id": "new-hostel-commissioning-11",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/011.jpg",
        "alt": "New Hostel Commissioning photo 11"
      },
      {
        "id": "new-hostel-commissioning-12",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/012.jpg",
        "alt": "New Hostel Commissioning photo 12"
      },
      {
        "id": "new-hostel-commissioning-13",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/013.jpg",
        "alt": "New Hostel Commissioning photo 13"
      },
      {
        "id": "new-hostel-commissioning-14",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/014.jpg",
        "alt": "New Hostel Commissioning photo 14"
      },
      {
        "id": "new-hostel-commissioning-15",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/015.jpg",
        "alt": "New Hostel Commissioning photo 15"
      },
      {
        "id": "new-hostel-commissioning-16",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/016.jpg",
        "alt": "New Hostel Commissioning photo 16"
      },
      {
        "id": "new-hostel-commissioning-17",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/017.jpg",
        "alt": "New Hostel Commissioning photo 17"
      },
      {
        "id": "new-hostel-commissioning-18",
        "src": "/images/insiderun/gallery-full/new-hostel-commissioning/018.jpg",
        "alt": "New Hostel Commissioning photo 18"
      }
    ]
  },
  {
    "id": "registrar-sendforth-2",
    "title": "Registrar Sendforth",
    "photoCount": 30,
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
      },
      {
        "id": "registrar-sendforth-2-9",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/009.jpg",
        "alt": "Registrar Sendforth photo 9"
      },
      {
        "id": "registrar-sendforth-2-10",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/010.jpg",
        "alt": "Registrar Sendforth photo 10"
      },
      {
        "id": "registrar-sendforth-2-11",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/011.jpg",
        "alt": "Registrar Sendforth photo 11"
      },
      {
        "id": "registrar-sendforth-2-12",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/012.jpg",
        "alt": "Registrar Sendforth photo 12"
      },
      {
        "id": "registrar-sendforth-2-13",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/013.jpg",
        "alt": "Registrar Sendforth photo 13"
      },
      {
        "id": "registrar-sendforth-2-14",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/014.jpg",
        "alt": "Registrar Sendforth photo 14"
      },
      {
        "id": "registrar-sendforth-2-15",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/015.jpg",
        "alt": "Registrar Sendforth photo 15"
      },
      {
        "id": "registrar-sendforth-2-16",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/016.jpg",
        "alt": "Registrar Sendforth photo 16"
      },
      {
        "id": "registrar-sendforth-2-17",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/017.jpg",
        "alt": "Registrar Sendforth photo 17"
      },
      {
        "id": "registrar-sendforth-2-18",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/018.jpg",
        "alt": "Registrar Sendforth photo 18"
      },
      {
        "id": "registrar-sendforth-2-19",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/019.jpg",
        "alt": "Registrar Sendforth photo 19"
      },
      {
        "id": "registrar-sendforth-2-20",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/020.jpg",
        "alt": "Registrar Sendforth photo 20"
      },
      {
        "id": "registrar-sendforth-2-21",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/021.jpg",
        "alt": "Registrar Sendforth photo 21"
      },
      {
        "id": "registrar-sendforth-2-22",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/022.jpg",
        "alt": "Registrar Sendforth photo 22"
      },
      {
        "id": "registrar-sendforth-2-23",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/023.jpg",
        "alt": "Registrar Sendforth photo 23"
      },
      {
        "id": "registrar-sendforth-2-24",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/024.jpg",
        "alt": "Registrar Sendforth photo 24"
      },
      {
        "id": "registrar-sendforth-2-25",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/025.jpg",
        "alt": "Registrar Sendforth photo 25"
      },
      {
        "id": "registrar-sendforth-2-26",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/026.jpg",
        "alt": "Registrar Sendforth photo 26"
      },
      {
        "id": "registrar-sendforth-2-27",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/027.jpg",
        "alt": "Registrar Sendforth photo 27"
      },
      {
        "id": "registrar-sendforth-2-28",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/028.jpg",
        "alt": "Registrar Sendforth photo 28"
      },
      {
        "id": "registrar-sendforth-2-29",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/029.jpg",
        "alt": "Registrar Sendforth photo 29"
      },
      {
        "id": "registrar-sendforth-2-30",
        "src": "/images/insiderun/gallery-full/registrar-sendforth-2/030.jpg",
        "alt": "Registrar Sendforth photo 30"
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
    "photoCount": 29,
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
      },
      {
        "id": "induction-of-nursing-students-9",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/009.jpg",
        "alt": "Induction of Nursing Students photo 9"
      },
      {
        "id": "induction-of-nursing-students-10",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/010.jpg",
        "alt": "Induction of Nursing Students photo 10"
      },
      {
        "id": "induction-of-nursing-students-11",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/011.jpg",
        "alt": "Induction of Nursing Students photo 11"
      },
      {
        "id": "induction-of-nursing-students-12",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/012.jpg",
        "alt": "Induction of Nursing Students photo 12"
      },
      {
        "id": "induction-of-nursing-students-13",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/013.jpg",
        "alt": "Induction of Nursing Students photo 13"
      },
      {
        "id": "induction-of-nursing-students-14",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/014.jpg",
        "alt": "Induction of Nursing Students photo 14"
      },
      {
        "id": "induction-of-nursing-students-15",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/015.jpg",
        "alt": "Induction of Nursing Students photo 15"
      },
      {
        "id": "induction-of-nursing-students-16",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/016.jpg",
        "alt": "Induction of Nursing Students photo 16"
      },
      {
        "id": "induction-of-nursing-students-17",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/017.jpg",
        "alt": "Induction of Nursing Students photo 17"
      },
      {
        "id": "induction-of-nursing-students-18",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/018.jpg",
        "alt": "Induction of Nursing Students photo 18"
      },
      {
        "id": "induction-of-nursing-students-19",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/019.jpg",
        "alt": "Induction of Nursing Students photo 19"
      },
      {
        "id": "induction-of-nursing-students-20",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/020.jpg",
        "alt": "Induction of Nursing Students photo 20"
      },
      {
        "id": "induction-of-nursing-students-21",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/021.jpg",
        "alt": "Induction of Nursing Students photo 21"
      },
      {
        "id": "induction-of-nursing-students-22",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/022.jpg",
        "alt": "Induction of Nursing Students photo 22"
      },
      {
        "id": "induction-of-nursing-students-23",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/023.jpg",
        "alt": "Induction of Nursing Students photo 23"
      },
      {
        "id": "induction-of-nursing-students-24",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/024.jpg",
        "alt": "Induction of Nursing Students photo 24"
      },
      {
        "id": "induction-of-nursing-students-25",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/025.jpg",
        "alt": "Induction of Nursing Students photo 25"
      },
      {
        "id": "induction-of-nursing-students-26",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/026.jpg",
        "alt": "Induction of Nursing Students photo 26"
      },
      {
        "id": "induction-of-nursing-students-27",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/027.jpg",
        "alt": "Induction of Nursing Students photo 27"
      },
      {
        "id": "induction-of-nursing-students-28",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/028.jpg",
        "alt": "Induction of Nursing Students photo 28"
      },
      {
        "id": "induction-of-nursing-students-29",
        "src": "/images/insiderun/gallery-full/induction-of-nursing-students/029.jpg",
        "alt": "Induction of Nursing Students photo 29"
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
    "photoCount": 15,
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
      },
      {
        "id": "tekena-tamuno-library-visits-vc-9",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/009.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 9"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-10",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/010.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 10"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-11",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/011.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 11"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-12",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/012.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 12"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-13",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/013.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 13"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-14",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/014.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 14"
      },
      {
        "id": "tekena-tamuno-library-visits-vc-15",
        "src": "/images/insiderun/gallery-full/tekena-tamuno-library-visits-vc/015.jpg",
        "alt": "Tekena Tamuno Library Visits VC photo 15"
      }
    ]
  },
  {
    "id": "bursary-week-catch-them-young",
    "title": "Bursary Week: Catch Them Young",
    "photoCount": 17,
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
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/013.jpg",
        "alt": "Bursary Week: Catch Them Young photo 13"
      },
      {
        "id": "bursary-week-catch-them-young-14",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/014.jpg",
        "alt": "Bursary Week: Catch Them Young photo 14"
      },
      {
        "id": "bursary-week-catch-them-young-15",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/015.jpg",
        "alt": "Bursary Week: Catch Them Young photo 15"
      },
      {
        "id": "bursary-week-catch-them-young-16",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/016.jpg",
        "alt": "Bursary Week: Catch Them Young photo 16"
      },
      {
        "id": "bursary-week-catch-them-young-17",
        "src": "/images/insiderun/gallery-full/bursary-week-catch-them-young/017.jpg",
        "alt": "Bursary Week: Catch Them Young photo 17"
      }
    ]
  },
  {
    "id": "bursary-week-in-pictures",
    "title": "Bursary Week in Pictures",
    "photoCount": 20,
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
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/003.jpg",
        "alt": "Bursary Week in Pictures photo 3"
      },
      {
        "id": "bursary-week-in-pictures-4",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/004.jpg",
        "alt": "Bursary Week in Pictures photo 4"
      },
      {
        "id": "bursary-week-in-pictures-5",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/005.jpg",
        "alt": "Bursary Week in Pictures photo 5"
      },
      {
        "id": "bursary-week-in-pictures-6",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/006.jpg",
        "alt": "Bursary Week in Pictures photo 6"
      },
      {
        "id": "bursary-week-in-pictures-7",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/007.jpg",
        "alt": "Bursary Week in Pictures photo 7"
      },
      {
        "id": "bursary-week-in-pictures-8",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/008.jpg",
        "alt": "Bursary Week in Pictures photo 8"
      },
      {
        "id": "bursary-week-in-pictures-9",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/009.jpg",
        "alt": "Bursary Week in Pictures photo 9"
      },
      {
        "id": "bursary-week-in-pictures-10",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/010.jpg",
        "alt": "Bursary Week in Pictures photo 10"
      },
      {
        "id": "bursary-week-in-pictures-11",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/011.jpg",
        "alt": "Bursary Week in Pictures photo 11"
      },
      {
        "id": "bursary-week-in-pictures-12",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/012.jpg",
        "alt": "Bursary Week in Pictures photo 12"
      },
      {
        "id": "bursary-week-in-pictures-13",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/013.jpg",
        "alt": "Bursary Week in Pictures photo 13"
      },
      {
        "id": "bursary-week-in-pictures-14",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/014.jpg",
        "alt": "Bursary Week in Pictures photo 14"
      },
      {
        "id": "bursary-week-in-pictures-15",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/015.jpg",
        "alt": "Bursary Week in Pictures photo 15"
      },
      {
        "id": "bursary-week-in-pictures-16",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/016.jpg",
        "alt": "Bursary Week in Pictures photo 16"
      },
      {
        "id": "bursary-week-in-pictures-17",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/017.jpg",
        "alt": "Bursary Week in Pictures photo 17"
      },
      {
        "id": "bursary-week-in-pictures-18",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/018.jpg",
        "alt": "Bursary Week in Pictures photo 18"
      },
      {
        "id": "bursary-week-in-pictures-19",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/019.jpg",
        "alt": "Bursary Week in Pictures photo 19"
      },
      {
        "id": "bursary-week-in-pictures-20",
        "src": "/images/insiderun/gallery-full/bursary-week-in-pictures/020.jpg",
        "alt": "Bursary Week in Pictures photo 20"
      }
    ]
  },
  {
    "id": "vcs-60th-birthday",
    "title": "Vice-Chancellor's 60th Birthday",
    "photoCount": 52,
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
      },
      {
        "id": "vcs-60th-birthday-9",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/009.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 9"
      },
      {
        "id": "vcs-60th-birthday-10",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/010.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 10"
      },
      {
        "id": "vcs-60th-birthday-11",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/011.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 11"
      },
      {
        "id": "vcs-60th-birthday-12",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/012.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 12"
      },
      {
        "id": "vcs-60th-birthday-13",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/013.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 13"
      },
      {
        "id": "vcs-60th-birthday-14",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/014.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 14"
      },
      {
        "id": "vcs-60th-birthday-15",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/015.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 15"
      },
      {
        "id": "vcs-60th-birthday-16",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/016.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 16"
      },
      {
        "id": "vcs-60th-birthday-17",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/017.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 17"
      },
      {
        "id": "vcs-60th-birthday-18",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/018.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 18"
      },
      {
        "id": "vcs-60th-birthday-19",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/019.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 19"
      },
      {
        "id": "vcs-60th-birthday-20",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/020.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 20"
      },
      {
        "id": "vcs-60th-birthday-21",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/021.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 21"
      },
      {
        "id": "vcs-60th-birthday-22",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/022.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 22"
      },
      {
        "id": "vcs-60th-birthday-23",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/023.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 23"
      },
      {
        "id": "vcs-60th-birthday-24",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/024.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 24"
      },
      {
        "id": "vcs-60th-birthday-25",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/025.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 25"
      },
      {
        "id": "vcs-60th-birthday-26",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/026.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 26"
      },
      {
        "id": "vcs-60th-birthday-27",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/027.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 27"
      },
      {
        "id": "vcs-60th-birthday-28",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/028.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 28"
      },
      {
        "id": "vcs-60th-birthday-29",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/029.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 29"
      },
      {
        "id": "vcs-60th-birthday-30",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/030.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 30"
      },
      {
        "id": "vcs-60th-birthday-31",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/031.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 31"
      },
      {
        "id": "vcs-60th-birthday-32",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/032.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 32"
      },
      {
        "id": "vcs-60th-birthday-33",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/033.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 33"
      },
      {
        "id": "vcs-60th-birthday-34",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/034.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 34"
      },
      {
        "id": "vcs-60th-birthday-35",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/035.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 35"
      },
      {
        "id": "vcs-60th-birthday-36",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/036.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 36"
      },
      {
        "id": "vcs-60th-birthday-37",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/037.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 37"
      },
      {
        "id": "vcs-60th-birthday-38",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/038.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 38"
      },
      {
        "id": "vcs-60th-birthday-39",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/039.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 39"
      },
      {
        "id": "vcs-60th-birthday-40",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/040.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 40"
      },
      {
        "id": "vcs-60th-birthday-41",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/041.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 41"
      },
      {
        "id": "vcs-60th-birthday-42",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/042.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 42"
      },
      {
        "id": "vcs-60th-birthday-43",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/043.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 43"
      },
      {
        "id": "vcs-60th-birthday-44",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/044.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 44"
      },
      {
        "id": "vcs-60th-birthday-45",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/045.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 45"
      },
      {
        "id": "vcs-60th-birthday-46",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/046.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 46"
      },
      {
        "id": "vcs-60th-birthday-47",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/047.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 47"
      },
      {
        "id": "vcs-60th-birthday-48",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/048.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 48"
      },
      {
        "id": "vcs-60th-birthday-49",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/049.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 49"
      },
      {
        "id": "vcs-60th-birthday-50",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/050.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 50"
      },
      {
        "id": "vcs-60th-birthday-51",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/051.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 51"
      },
      {
        "id": "vcs-60th-birthday-52",
        "src": "/images/insiderun/gallery-full/vcs-60th-birthday/052.jpg",
        "alt": "Vice-Chancellor's 60th Birthday photo 52"
      }
    ]
  },
  {
    "id": "registry-workshop-day-3",
    "title": "Registry Workshop: Day 3",
    "photoCount": 104,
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
      },
      {
        "id": "registry-workshop-day-3-9",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/009.jpg",
        "alt": "Registry Workshop: Day 3 photo 9"
      },
      {
        "id": "registry-workshop-day-3-10",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/010.jpg",
        "alt": "Registry Workshop: Day 3 photo 10"
      },
      {
        "id": "registry-workshop-day-3-11",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/011.jpg",
        "alt": "Registry Workshop: Day 3 photo 11"
      },
      {
        "id": "registry-workshop-day-3-12",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/012.jpg",
        "alt": "Registry Workshop: Day 3 photo 12"
      },
      {
        "id": "registry-workshop-day-3-13",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/013.jpg",
        "alt": "Registry Workshop: Day 3 photo 13"
      },
      {
        "id": "registry-workshop-day-3-14",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/014.jpg",
        "alt": "Registry Workshop: Day 3 photo 14"
      },
      {
        "id": "registry-workshop-day-3-15",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/015.jpg",
        "alt": "Registry Workshop: Day 3 photo 15"
      },
      {
        "id": "registry-workshop-day-3-16",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/016.jpg",
        "alt": "Registry Workshop: Day 3 photo 16"
      },
      {
        "id": "registry-workshop-day-3-17",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/017.jpg",
        "alt": "Registry Workshop: Day 3 photo 17"
      },
      {
        "id": "registry-workshop-day-3-18",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/018.jpg",
        "alt": "Registry Workshop: Day 3 photo 18"
      },
      {
        "id": "registry-workshop-day-3-19",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/019.jpg",
        "alt": "Registry Workshop: Day 3 photo 19"
      },
      {
        "id": "registry-workshop-day-3-20",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/020.jpg",
        "alt": "Registry Workshop: Day 3 photo 20"
      },
      {
        "id": "registry-workshop-day-3-21",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/021.jpg",
        "alt": "Registry Workshop: Day 3 photo 21"
      },
      {
        "id": "registry-workshop-day-3-22",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/022.jpg",
        "alt": "Registry Workshop: Day 3 photo 22"
      },
      {
        "id": "registry-workshop-day-3-23",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/023.jpg",
        "alt": "Registry Workshop: Day 3 photo 23"
      },
      {
        "id": "registry-workshop-day-3-24",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/024.jpg",
        "alt": "Registry Workshop: Day 3 photo 24"
      },
      {
        "id": "registry-workshop-day-3-25",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/025.jpg",
        "alt": "Registry Workshop: Day 3 photo 25"
      },
      {
        "id": "registry-workshop-day-3-26",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/026.jpg",
        "alt": "Registry Workshop: Day 3 photo 26"
      },
      {
        "id": "registry-workshop-day-3-27",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/027.jpg",
        "alt": "Registry Workshop: Day 3 photo 27"
      },
      {
        "id": "registry-workshop-day-3-28",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/028.jpg",
        "alt": "Registry Workshop: Day 3 photo 28"
      },
      {
        "id": "registry-workshop-day-3-29",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/029.jpg",
        "alt": "Registry Workshop: Day 3 photo 29"
      },
      {
        "id": "registry-workshop-day-3-30",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/030.jpg",
        "alt": "Registry Workshop: Day 3 photo 30"
      },
      {
        "id": "registry-workshop-day-3-31",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/031.jpg",
        "alt": "Registry Workshop: Day 3 photo 31"
      },
      {
        "id": "registry-workshop-day-3-32",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/032.jpg",
        "alt": "Registry Workshop: Day 3 photo 32"
      },
      {
        "id": "registry-workshop-day-3-33",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/033.jpg",
        "alt": "Registry Workshop: Day 3 photo 33"
      },
      {
        "id": "registry-workshop-day-3-34",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/034.jpg",
        "alt": "Registry Workshop: Day 3 photo 34"
      },
      {
        "id": "registry-workshop-day-3-35",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/035.jpg",
        "alt": "Registry Workshop: Day 3 photo 35"
      },
      {
        "id": "registry-workshop-day-3-36",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/036.jpg",
        "alt": "Registry Workshop: Day 3 photo 36"
      },
      {
        "id": "registry-workshop-day-3-37",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/037.jpg",
        "alt": "Registry Workshop: Day 3 photo 37"
      },
      {
        "id": "registry-workshop-day-3-38",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/038.jpg",
        "alt": "Registry Workshop: Day 3 photo 38"
      },
      {
        "id": "registry-workshop-day-3-39",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/039.jpg",
        "alt": "Registry Workshop: Day 3 photo 39"
      },
      {
        "id": "registry-workshop-day-3-40",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/040.jpg",
        "alt": "Registry Workshop: Day 3 photo 40"
      },
      {
        "id": "registry-workshop-day-3-41",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/041.jpg",
        "alt": "Registry Workshop: Day 3 photo 41"
      },
      {
        "id": "registry-workshop-day-3-42",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/042.jpg",
        "alt": "Registry Workshop: Day 3 photo 42"
      },
      {
        "id": "registry-workshop-day-3-43",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/043.jpg",
        "alt": "Registry Workshop: Day 3 photo 43"
      },
      {
        "id": "registry-workshop-day-3-44",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/044.jpg",
        "alt": "Registry Workshop: Day 3 photo 44"
      },
      {
        "id": "registry-workshop-day-3-45",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/045.jpg",
        "alt": "Registry Workshop: Day 3 photo 45"
      },
      {
        "id": "registry-workshop-day-3-46",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/046.jpg",
        "alt": "Registry Workshop: Day 3 photo 46"
      },
      {
        "id": "registry-workshop-day-3-47",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/047.jpg",
        "alt": "Registry Workshop: Day 3 photo 47"
      },
      {
        "id": "registry-workshop-day-3-48",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/048.jpg",
        "alt": "Registry Workshop: Day 3 photo 48"
      },
      {
        "id": "registry-workshop-day-3-49",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/049.jpg",
        "alt": "Registry Workshop: Day 3 photo 49"
      },
      {
        "id": "registry-workshop-day-3-50",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/050.jpg",
        "alt": "Registry Workshop: Day 3 photo 50"
      },
      {
        "id": "registry-workshop-day-3-51",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/051.jpg",
        "alt": "Registry Workshop: Day 3 photo 51"
      },
      {
        "id": "registry-workshop-day-3-52",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/052.jpg",
        "alt": "Registry Workshop: Day 3 photo 52"
      },
      {
        "id": "registry-workshop-day-3-53",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/053.jpg",
        "alt": "Registry Workshop: Day 3 photo 53"
      },
      {
        "id": "registry-workshop-day-3-54",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/054.jpg",
        "alt": "Registry Workshop: Day 3 photo 54"
      },
      {
        "id": "registry-workshop-day-3-55",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/055.jpg",
        "alt": "Registry Workshop: Day 3 photo 55"
      },
      {
        "id": "registry-workshop-day-3-56",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/056.jpg",
        "alt": "Registry Workshop: Day 3 photo 56"
      },
      {
        "id": "registry-workshop-day-3-57",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/057.jpg",
        "alt": "Registry Workshop: Day 3 photo 57"
      },
      {
        "id": "registry-workshop-day-3-58",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/058.jpg",
        "alt": "Registry Workshop: Day 3 photo 58"
      },
      {
        "id": "registry-workshop-day-3-59",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/059.jpg",
        "alt": "Registry Workshop: Day 3 photo 59"
      },
      {
        "id": "registry-workshop-day-3-60",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/060.jpg",
        "alt": "Registry Workshop: Day 3 photo 60"
      },
      {
        "id": "registry-workshop-day-3-61",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/061.jpg",
        "alt": "Registry Workshop: Day 3 photo 61"
      },
      {
        "id": "registry-workshop-day-3-62",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/062.jpg",
        "alt": "Registry Workshop: Day 3 photo 62"
      },
      {
        "id": "registry-workshop-day-3-63",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/063.jpg",
        "alt": "Registry Workshop: Day 3 photo 63"
      },
      {
        "id": "registry-workshop-day-3-64",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/064.jpg",
        "alt": "Registry Workshop: Day 3 photo 64"
      },
      {
        "id": "registry-workshop-day-3-65",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/065.jpg",
        "alt": "Registry Workshop: Day 3 photo 65"
      },
      {
        "id": "registry-workshop-day-3-66",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/066.jpg",
        "alt": "Registry Workshop: Day 3 photo 66"
      },
      {
        "id": "registry-workshop-day-3-67",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/067.jpg",
        "alt": "Registry Workshop: Day 3 photo 67"
      },
      {
        "id": "registry-workshop-day-3-68",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/068.jpg",
        "alt": "Registry Workshop: Day 3 photo 68"
      },
      {
        "id": "registry-workshop-day-3-69",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/069.jpg",
        "alt": "Registry Workshop: Day 3 photo 69"
      },
      {
        "id": "registry-workshop-day-3-70",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/070.jpg",
        "alt": "Registry Workshop: Day 3 photo 70"
      },
      {
        "id": "registry-workshop-day-3-71",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/071.jpg",
        "alt": "Registry Workshop: Day 3 photo 71"
      },
      {
        "id": "registry-workshop-day-3-72",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/072.jpg",
        "alt": "Registry Workshop: Day 3 photo 72"
      },
      {
        "id": "registry-workshop-day-3-73",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/073.jpg",
        "alt": "Registry Workshop: Day 3 photo 73"
      },
      {
        "id": "registry-workshop-day-3-74",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/074.jpg",
        "alt": "Registry Workshop: Day 3 photo 74"
      },
      {
        "id": "registry-workshop-day-3-75",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/075.jpg",
        "alt": "Registry Workshop: Day 3 photo 75"
      },
      {
        "id": "registry-workshop-day-3-76",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/076.jpg",
        "alt": "Registry Workshop: Day 3 photo 76"
      },
      {
        "id": "registry-workshop-day-3-77",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/077.jpg",
        "alt": "Registry Workshop: Day 3 photo 77"
      },
      {
        "id": "registry-workshop-day-3-78",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/078.jpg",
        "alt": "Registry Workshop: Day 3 photo 78"
      },
      {
        "id": "registry-workshop-day-3-79",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/079.jpg",
        "alt": "Registry Workshop: Day 3 photo 79"
      },
      {
        "id": "registry-workshop-day-3-80",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/080.jpg",
        "alt": "Registry Workshop: Day 3 photo 80"
      },
      {
        "id": "registry-workshop-day-3-81",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/081.jpg",
        "alt": "Registry Workshop: Day 3 photo 81"
      },
      {
        "id": "registry-workshop-day-3-82",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/082.jpg",
        "alt": "Registry Workshop: Day 3 photo 82"
      },
      {
        "id": "registry-workshop-day-3-83",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/083.jpg",
        "alt": "Registry Workshop: Day 3 photo 83"
      },
      {
        "id": "registry-workshop-day-3-84",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/084.jpg",
        "alt": "Registry Workshop: Day 3 photo 84"
      },
      {
        "id": "registry-workshop-day-3-85",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/085.jpg",
        "alt": "Registry Workshop: Day 3 photo 85"
      },
      {
        "id": "registry-workshop-day-3-86",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/086.jpg",
        "alt": "Registry Workshop: Day 3 photo 86"
      },
      {
        "id": "registry-workshop-day-3-87",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/087.jpg",
        "alt": "Registry Workshop: Day 3 photo 87"
      },
      {
        "id": "registry-workshop-day-3-88",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/088.jpg",
        "alt": "Registry Workshop: Day 3 photo 88"
      },
      {
        "id": "registry-workshop-day-3-89",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/089.jpg",
        "alt": "Registry Workshop: Day 3 photo 89"
      },
      {
        "id": "registry-workshop-day-3-90",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/090.jpg",
        "alt": "Registry Workshop: Day 3 photo 90"
      },
      {
        "id": "registry-workshop-day-3-91",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/091.jpg",
        "alt": "Registry Workshop: Day 3 photo 91"
      },
      {
        "id": "registry-workshop-day-3-92",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/092.jpg",
        "alt": "Registry Workshop: Day 3 photo 92"
      },
      {
        "id": "registry-workshop-day-3-93",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/093.jpg",
        "alt": "Registry Workshop: Day 3 photo 93"
      },
      {
        "id": "registry-workshop-day-3-94",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/094.jpg",
        "alt": "Registry Workshop: Day 3 photo 94"
      },
      {
        "id": "registry-workshop-day-3-95",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/095.jpg",
        "alt": "Registry Workshop: Day 3 photo 95"
      },
      {
        "id": "registry-workshop-day-3-96",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/096.jpg",
        "alt": "Registry Workshop: Day 3 photo 96"
      },
      {
        "id": "registry-workshop-day-3-97",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/097.jpg",
        "alt": "Registry Workshop: Day 3 photo 97"
      },
      {
        "id": "registry-workshop-day-3-98",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/098.jpg",
        "alt": "Registry Workshop: Day 3 photo 98"
      },
      {
        "id": "registry-workshop-day-3-99",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/099.jpg",
        "alt": "Registry Workshop: Day 3 photo 99"
      },
      {
        "id": "registry-workshop-day-3-100",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/100.jpg",
        "alt": "Registry Workshop: Day 3 photo 100"
      },
      {
        "id": "registry-workshop-day-3-101",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/101.jpg",
        "alt": "Registry Workshop: Day 3 photo 101"
      },
      {
        "id": "registry-workshop-day-3-102",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/102.jpg",
        "alt": "Registry Workshop: Day 3 photo 102"
      },
      {
        "id": "registry-workshop-day-3-103",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/103.jpg",
        "alt": "Registry Workshop: Day 3 photo 103"
      },
      {
        "id": "registry-workshop-day-3-104",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-3/104.jpg",
        "alt": "Registry Workshop: Day 3 photo 104"
      }
    ]
  },
  {
    "id": "registry-workshop-day-2",
    "title": "Registry Workshop: Day 2",
    "photoCount": 97,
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
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/008.jpg",
        "alt": "Registry Workshop: Day 2 photo 8"
      },
      {
        "id": "registry-workshop-day-2-9",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/009.jpg",
        "alt": "Registry Workshop: Day 2 photo 9"
      },
      {
        "id": "registry-workshop-day-2-10",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/010.jpg",
        "alt": "Registry Workshop: Day 2 photo 10"
      },
      {
        "id": "registry-workshop-day-2-11",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/011.jpg",
        "alt": "Registry Workshop: Day 2 photo 11"
      },
      {
        "id": "registry-workshop-day-2-12",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/012.jpg",
        "alt": "Registry Workshop: Day 2 photo 12"
      },
      {
        "id": "registry-workshop-day-2-13",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/013.jpg",
        "alt": "Registry Workshop: Day 2 photo 13"
      },
      {
        "id": "registry-workshop-day-2-14",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/014.jpg",
        "alt": "Registry Workshop: Day 2 photo 14"
      },
      {
        "id": "registry-workshop-day-2-15",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/015.jpg",
        "alt": "Registry Workshop: Day 2 photo 15"
      },
      {
        "id": "registry-workshop-day-2-16",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/016.jpg",
        "alt": "Registry Workshop: Day 2 photo 16"
      },
      {
        "id": "registry-workshop-day-2-17",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/017.jpg",
        "alt": "Registry Workshop: Day 2 photo 17"
      },
      {
        "id": "registry-workshop-day-2-18",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/018.jpg",
        "alt": "Registry Workshop: Day 2 photo 18"
      },
      {
        "id": "registry-workshop-day-2-19",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/019.jpg",
        "alt": "Registry Workshop: Day 2 photo 19"
      },
      {
        "id": "registry-workshop-day-2-20",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/020.jpg",
        "alt": "Registry Workshop: Day 2 photo 20"
      },
      {
        "id": "registry-workshop-day-2-21",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/021.jpg",
        "alt": "Registry Workshop: Day 2 photo 21"
      },
      {
        "id": "registry-workshop-day-2-22",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/022.jpg",
        "alt": "Registry Workshop: Day 2 photo 22"
      },
      {
        "id": "registry-workshop-day-2-23",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/023.jpg",
        "alt": "Registry Workshop: Day 2 photo 23"
      },
      {
        "id": "registry-workshop-day-2-24",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/024.jpg",
        "alt": "Registry Workshop: Day 2 photo 24"
      },
      {
        "id": "registry-workshop-day-2-25",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/025.jpg",
        "alt": "Registry Workshop: Day 2 photo 25"
      },
      {
        "id": "registry-workshop-day-2-26",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/026.jpg",
        "alt": "Registry Workshop: Day 2 photo 26"
      },
      {
        "id": "registry-workshop-day-2-27",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/027.jpg",
        "alt": "Registry Workshop: Day 2 photo 27"
      },
      {
        "id": "registry-workshop-day-2-28",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/028.jpg",
        "alt": "Registry Workshop: Day 2 photo 28"
      },
      {
        "id": "registry-workshop-day-2-29",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/029.jpg",
        "alt": "Registry Workshop: Day 2 photo 29"
      },
      {
        "id": "registry-workshop-day-2-30",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/030.jpg",
        "alt": "Registry Workshop: Day 2 photo 30"
      },
      {
        "id": "registry-workshop-day-2-31",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/031.jpg",
        "alt": "Registry Workshop: Day 2 photo 31"
      },
      {
        "id": "registry-workshop-day-2-32",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/032.jpg",
        "alt": "Registry Workshop: Day 2 photo 32"
      },
      {
        "id": "registry-workshop-day-2-33",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/033.jpg",
        "alt": "Registry Workshop: Day 2 photo 33"
      },
      {
        "id": "registry-workshop-day-2-34",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/034.jpg",
        "alt": "Registry Workshop: Day 2 photo 34"
      },
      {
        "id": "registry-workshop-day-2-35",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/035.jpg",
        "alt": "Registry Workshop: Day 2 photo 35"
      },
      {
        "id": "registry-workshop-day-2-36",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/036.jpg",
        "alt": "Registry Workshop: Day 2 photo 36"
      },
      {
        "id": "registry-workshop-day-2-37",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/037.jpg",
        "alt": "Registry Workshop: Day 2 photo 37"
      },
      {
        "id": "registry-workshop-day-2-38",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/038.jpg",
        "alt": "Registry Workshop: Day 2 photo 38"
      },
      {
        "id": "registry-workshop-day-2-39",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/039.jpg",
        "alt": "Registry Workshop: Day 2 photo 39"
      },
      {
        "id": "registry-workshop-day-2-40",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/040.jpg",
        "alt": "Registry Workshop: Day 2 photo 40"
      },
      {
        "id": "registry-workshop-day-2-41",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/041.jpg",
        "alt": "Registry Workshop: Day 2 photo 41"
      },
      {
        "id": "registry-workshop-day-2-42",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/042.jpg",
        "alt": "Registry Workshop: Day 2 photo 42"
      },
      {
        "id": "registry-workshop-day-2-43",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/043.jpg",
        "alt": "Registry Workshop: Day 2 photo 43"
      },
      {
        "id": "registry-workshop-day-2-44",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/044.jpg",
        "alt": "Registry Workshop: Day 2 photo 44"
      },
      {
        "id": "registry-workshop-day-2-45",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/045.jpg",
        "alt": "Registry Workshop: Day 2 photo 45"
      },
      {
        "id": "registry-workshop-day-2-46",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/046.jpg",
        "alt": "Registry Workshop: Day 2 photo 46"
      },
      {
        "id": "registry-workshop-day-2-47",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/047.jpg",
        "alt": "Registry Workshop: Day 2 photo 47"
      },
      {
        "id": "registry-workshop-day-2-48",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/048.jpg",
        "alt": "Registry Workshop: Day 2 photo 48"
      },
      {
        "id": "registry-workshop-day-2-49",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/049.jpg",
        "alt": "Registry Workshop: Day 2 photo 49"
      },
      {
        "id": "registry-workshop-day-2-50",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/050.jpg",
        "alt": "Registry Workshop: Day 2 photo 50"
      },
      {
        "id": "registry-workshop-day-2-51",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/051.jpg",
        "alt": "Registry Workshop: Day 2 photo 51"
      },
      {
        "id": "registry-workshop-day-2-52",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/052.jpg",
        "alt": "Registry Workshop: Day 2 photo 52"
      },
      {
        "id": "registry-workshop-day-2-53",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/053.jpg",
        "alt": "Registry Workshop: Day 2 photo 53"
      },
      {
        "id": "registry-workshop-day-2-54",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/054.jpg",
        "alt": "Registry Workshop: Day 2 photo 54"
      },
      {
        "id": "registry-workshop-day-2-55",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/055.jpg",
        "alt": "Registry Workshop: Day 2 photo 55"
      },
      {
        "id": "registry-workshop-day-2-56",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/056.jpg",
        "alt": "Registry Workshop: Day 2 photo 56"
      },
      {
        "id": "registry-workshop-day-2-57",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/057.jpg",
        "alt": "Registry Workshop: Day 2 photo 57"
      },
      {
        "id": "registry-workshop-day-2-58",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/058.jpg",
        "alt": "Registry Workshop: Day 2 photo 58"
      },
      {
        "id": "registry-workshop-day-2-59",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/059.jpg",
        "alt": "Registry Workshop: Day 2 photo 59"
      },
      {
        "id": "registry-workshop-day-2-60",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/060.jpg",
        "alt": "Registry Workshop: Day 2 photo 60"
      },
      {
        "id": "registry-workshop-day-2-61",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/061.jpg",
        "alt": "Registry Workshop: Day 2 photo 61"
      },
      {
        "id": "registry-workshop-day-2-62",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/062.jpg",
        "alt": "Registry Workshop: Day 2 photo 62"
      },
      {
        "id": "registry-workshop-day-2-63",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/063.jpg",
        "alt": "Registry Workshop: Day 2 photo 63"
      },
      {
        "id": "registry-workshop-day-2-64",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/064.jpg",
        "alt": "Registry Workshop: Day 2 photo 64"
      },
      {
        "id": "registry-workshop-day-2-65",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/065.jpg",
        "alt": "Registry Workshop: Day 2 photo 65"
      },
      {
        "id": "registry-workshop-day-2-66",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/066.jpg",
        "alt": "Registry Workshop: Day 2 photo 66"
      },
      {
        "id": "registry-workshop-day-2-67",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/067.jpg",
        "alt": "Registry Workshop: Day 2 photo 67"
      },
      {
        "id": "registry-workshop-day-2-68",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/068.jpg",
        "alt": "Registry Workshop: Day 2 photo 68"
      },
      {
        "id": "registry-workshop-day-2-69",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/069.jpg",
        "alt": "Registry Workshop: Day 2 photo 69"
      },
      {
        "id": "registry-workshop-day-2-70",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/070.jpg",
        "alt": "Registry Workshop: Day 2 photo 70"
      },
      {
        "id": "registry-workshop-day-2-71",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/071.jpg",
        "alt": "Registry Workshop: Day 2 photo 71"
      },
      {
        "id": "registry-workshop-day-2-72",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/072.jpg",
        "alt": "Registry Workshop: Day 2 photo 72"
      },
      {
        "id": "registry-workshop-day-2-73",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/073.jpg",
        "alt": "Registry Workshop: Day 2 photo 73"
      },
      {
        "id": "registry-workshop-day-2-74",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/074.jpg",
        "alt": "Registry Workshop: Day 2 photo 74"
      },
      {
        "id": "registry-workshop-day-2-75",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/075.jpg",
        "alt": "Registry Workshop: Day 2 photo 75"
      },
      {
        "id": "registry-workshop-day-2-76",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/076.jpg",
        "alt": "Registry Workshop: Day 2 photo 76"
      },
      {
        "id": "registry-workshop-day-2-77",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/077.jpg",
        "alt": "Registry Workshop: Day 2 photo 77"
      },
      {
        "id": "registry-workshop-day-2-78",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/078.jpg",
        "alt": "Registry Workshop: Day 2 photo 78"
      },
      {
        "id": "registry-workshop-day-2-79",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/079.jpg",
        "alt": "Registry Workshop: Day 2 photo 79"
      },
      {
        "id": "registry-workshop-day-2-80",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/080.jpg",
        "alt": "Registry Workshop: Day 2 photo 80"
      },
      {
        "id": "registry-workshop-day-2-81",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/081.jpg",
        "alt": "Registry Workshop: Day 2 photo 81"
      },
      {
        "id": "registry-workshop-day-2-82",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/082.jpg",
        "alt": "Registry Workshop: Day 2 photo 82"
      },
      {
        "id": "registry-workshop-day-2-83",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/083.jpg",
        "alt": "Registry Workshop: Day 2 photo 83"
      },
      {
        "id": "registry-workshop-day-2-84",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/084.jpg",
        "alt": "Registry Workshop: Day 2 photo 84"
      },
      {
        "id": "registry-workshop-day-2-85",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/085.jpg",
        "alt": "Registry Workshop: Day 2 photo 85"
      },
      {
        "id": "registry-workshop-day-2-86",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/086.jpg",
        "alt": "Registry Workshop: Day 2 photo 86"
      },
      {
        "id": "registry-workshop-day-2-87",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/087.jpg",
        "alt": "Registry Workshop: Day 2 photo 87"
      },
      {
        "id": "registry-workshop-day-2-88",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/088.jpg",
        "alt": "Registry Workshop: Day 2 photo 88"
      },
      {
        "id": "registry-workshop-day-2-89",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/089.jpg",
        "alt": "Registry Workshop: Day 2 photo 89"
      },
      {
        "id": "registry-workshop-day-2-90",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/090.jpg",
        "alt": "Registry Workshop: Day 2 photo 90"
      },
      {
        "id": "registry-workshop-day-2-91",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/091.jpg",
        "alt": "Registry Workshop: Day 2 photo 91"
      },
      {
        "id": "registry-workshop-day-2-92",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/092.jpg",
        "alt": "Registry Workshop: Day 2 photo 92"
      },
      {
        "id": "registry-workshop-day-2-93",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/093.jpg",
        "alt": "Registry Workshop: Day 2 photo 93"
      },
      {
        "id": "registry-workshop-day-2-94",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/094.jpg",
        "alt": "Registry Workshop: Day 2 photo 94"
      },
      {
        "id": "registry-workshop-day-2-95",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/095.jpg",
        "alt": "Registry Workshop: Day 2 photo 95"
      },
      {
        "id": "registry-workshop-day-2-96",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/096.jpg",
        "alt": "Registry Workshop: Day 2 photo 96"
      },
      {
        "id": "registry-workshop-day-2-97",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-2/097.jpg",
        "alt": "Registry Workshop: Day 2 photo 97"
      }
    ]
  },
  {
    "id": "registry-workshop-day-1",
    "title": "Registry Workshop: Day 1",
    "photoCount": 92,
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
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/008.jpg",
        "alt": "Registry Workshop: Day 1 photo 8"
      },
      {
        "id": "registry-workshop-day-1-9",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/009.jpg",
        "alt": "Registry Workshop: Day 1 photo 9"
      },
      {
        "id": "registry-workshop-day-1-10",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/010.jpg",
        "alt": "Registry Workshop: Day 1 photo 10"
      },
      {
        "id": "registry-workshop-day-1-11",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/011.jpg",
        "alt": "Registry Workshop: Day 1 photo 11"
      },
      {
        "id": "registry-workshop-day-1-12",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/012.jpg",
        "alt": "Registry Workshop: Day 1 photo 12"
      },
      {
        "id": "registry-workshop-day-1-13",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/013.jpg",
        "alt": "Registry Workshop: Day 1 photo 13"
      },
      {
        "id": "registry-workshop-day-1-14",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/014.jpg",
        "alt": "Registry Workshop: Day 1 photo 14"
      },
      {
        "id": "registry-workshop-day-1-15",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/015.jpg",
        "alt": "Registry Workshop: Day 1 photo 15"
      },
      {
        "id": "registry-workshop-day-1-16",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/016.jpg",
        "alt": "Registry Workshop: Day 1 photo 16"
      },
      {
        "id": "registry-workshop-day-1-17",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/017.jpg",
        "alt": "Registry Workshop: Day 1 photo 17"
      },
      {
        "id": "registry-workshop-day-1-18",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/018.jpg",
        "alt": "Registry Workshop: Day 1 photo 18"
      },
      {
        "id": "registry-workshop-day-1-19",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/019.jpg",
        "alt": "Registry Workshop: Day 1 photo 19"
      },
      {
        "id": "registry-workshop-day-1-20",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/020.jpg",
        "alt": "Registry Workshop: Day 1 photo 20"
      },
      {
        "id": "registry-workshop-day-1-21",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/021.jpg",
        "alt": "Registry Workshop: Day 1 photo 21"
      },
      {
        "id": "registry-workshop-day-1-22",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/022.jpg",
        "alt": "Registry Workshop: Day 1 photo 22"
      },
      {
        "id": "registry-workshop-day-1-23",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/023.jpg",
        "alt": "Registry Workshop: Day 1 photo 23"
      },
      {
        "id": "registry-workshop-day-1-24",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/024.jpg",
        "alt": "Registry Workshop: Day 1 photo 24"
      },
      {
        "id": "registry-workshop-day-1-25",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/025.jpg",
        "alt": "Registry Workshop: Day 1 photo 25"
      },
      {
        "id": "registry-workshop-day-1-26",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/026.jpg",
        "alt": "Registry Workshop: Day 1 photo 26"
      },
      {
        "id": "registry-workshop-day-1-27",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/027.jpg",
        "alt": "Registry Workshop: Day 1 photo 27"
      },
      {
        "id": "registry-workshop-day-1-28",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/028.jpg",
        "alt": "Registry Workshop: Day 1 photo 28"
      },
      {
        "id": "registry-workshop-day-1-29",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/029.jpg",
        "alt": "Registry Workshop: Day 1 photo 29"
      },
      {
        "id": "registry-workshop-day-1-30",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/030.jpg",
        "alt": "Registry Workshop: Day 1 photo 30"
      },
      {
        "id": "registry-workshop-day-1-31",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/031.jpg",
        "alt": "Registry Workshop: Day 1 photo 31"
      },
      {
        "id": "registry-workshop-day-1-32",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/032.jpg",
        "alt": "Registry Workshop: Day 1 photo 32"
      },
      {
        "id": "registry-workshop-day-1-33",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/033.jpg",
        "alt": "Registry Workshop: Day 1 photo 33"
      },
      {
        "id": "registry-workshop-day-1-34",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/034.jpg",
        "alt": "Registry Workshop: Day 1 photo 34"
      },
      {
        "id": "registry-workshop-day-1-35",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/035.jpg",
        "alt": "Registry Workshop: Day 1 photo 35"
      },
      {
        "id": "registry-workshop-day-1-36",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/036.jpg",
        "alt": "Registry Workshop: Day 1 photo 36"
      },
      {
        "id": "registry-workshop-day-1-37",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/037.jpg",
        "alt": "Registry Workshop: Day 1 photo 37"
      },
      {
        "id": "registry-workshop-day-1-38",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/038.jpg",
        "alt": "Registry Workshop: Day 1 photo 38"
      },
      {
        "id": "registry-workshop-day-1-39",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/039.jpg",
        "alt": "Registry Workshop: Day 1 photo 39"
      },
      {
        "id": "registry-workshop-day-1-40",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/040.jpg",
        "alt": "Registry Workshop: Day 1 photo 40"
      },
      {
        "id": "registry-workshop-day-1-41",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/041.jpg",
        "alt": "Registry Workshop: Day 1 photo 41"
      },
      {
        "id": "registry-workshop-day-1-42",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/042.jpg",
        "alt": "Registry Workshop: Day 1 photo 42"
      },
      {
        "id": "registry-workshop-day-1-43",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/043.jpg",
        "alt": "Registry Workshop: Day 1 photo 43"
      },
      {
        "id": "registry-workshop-day-1-44",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/044.jpg",
        "alt": "Registry Workshop: Day 1 photo 44"
      },
      {
        "id": "registry-workshop-day-1-45",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/045.jpg",
        "alt": "Registry Workshop: Day 1 photo 45"
      },
      {
        "id": "registry-workshop-day-1-46",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/046.jpg",
        "alt": "Registry Workshop: Day 1 photo 46"
      },
      {
        "id": "registry-workshop-day-1-47",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/047.jpg",
        "alt": "Registry Workshop: Day 1 photo 47"
      },
      {
        "id": "registry-workshop-day-1-48",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/048.jpg",
        "alt": "Registry Workshop: Day 1 photo 48"
      },
      {
        "id": "registry-workshop-day-1-49",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/049.jpg",
        "alt": "Registry Workshop: Day 1 photo 49"
      },
      {
        "id": "registry-workshop-day-1-50",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/050.jpg",
        "alt": "Registry Workshop: Day 1 photo 50"
      },
      {
        "id": "registry-workshop-day-1-51",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/051.jpg",
        "alt": "Registry Workshop: Day 1 photo 51"
      },
      {
        "id": "registry-workshop-day-1-52",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/052.jpg",
        "alt": "Registry Workshop: Day 1 photo 52"
      },
      {
        "id": "registry-workshop-day-1-53",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/053.jpg",
        "alt": "Registry Workshop: Day 1 photo 53"
      },
      {
        "id": "registry-workshop-day-1-54",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/054.jpg",
        "alt": "Registry Workshop: Day 1 photo 54"
      },
      {
        "id": "registry-workshop-day-1-55",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/055.jpg",
        "alt": "Registry Workshop: Day 1 photo 55"
      },
      {
        "id": "registry-workshop-day-1-56",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/056.jpg",
        "alt": "Registry Workshop: Day 1 photo 56"
      },
      {
        "id": "registry-workshop-day-1-57",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/057.jpg",
        "alt": "Registry Workshop: Day 1 photo 57"
      },
      {
        "id": "registry-workshop-day-1-58",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/058.jpg",
        "alt": "Registry Workshop: Day 1 photo 58"
      },
      {
        "id": "registry-workshop-day-1-59",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/059.jpg",
        "alt": "Registry Workshop: Day 1 photo 59"
      },
      {
        "id": "registry-workshop-day-1-60",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/060.jpg",
        "alt": "Registry Workshop: Day 1 photo 60"
      },
      {
        "id": "registry-workshop-day-1-61",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/061.jpg",
        "alt": "Registry Workshop: Day 1 photo 61"
      },
      {
        "id": "registry-workshop-day-1-62",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/062.jpg",
        "alt": "Registry Workshop: Day 1 photo 62"
      },
      {
        "id": "registry-workshop-day-1-63",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/063.jpg",
        "alt": "Registry Workshop: Day 1 photo 63"
      },
      {
        "id": "registry-workshop-day-1-64",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/064.jpg",
        "alt": "Registry Workshop: Day 1 photo 64"
      },
      {
        "id": "registry-workshop-day-1-65",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/065.jpg",
        "alt": "Registry Workshop: Day 1 photo 65"
      },
      {
        "id": "registry-workshop-day-1-66",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/066.jpg",
        "alt": "Registry Workshop: Day 1 photo 66"
      },
      {
        "id": "registry-workshop-day-1-67",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/067.jpg",
        "alt": "Registry Workshop: Day 1 photo 67"
      },
      {
        "id": "registry-workshop-day-1-68",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/068.jpg",
        "alt": "Registry Workshop: Day 1 photo 68"
      },
      {
        "id": "registry-workshop-day-1-69",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/069.jpg",
        "alt": "Registry Workshop: Day 1 photo 69"
      },
      {
        "id": "registry-workshop-day-1-70",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/070.jpg",
        "alt": "Registry Workshop: Day 1 photo 70"
      },
      {
        "id": "registry-workshop-day-1-71",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/071.jpg",
        "alt": "Registry Workshop: Day 1 photo 71"
      },
      {
        "id": "registry-workshop-day-1-72",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/072.jpg",
        "alt": "Registry Workshop: Day 1 photo 72"
      },
      {
        "id": "registry-workshop-day-1-73",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/073.jpg",
        "alt": "Registry Workshop: Day 1 photo 73"
      },
      {
        "id": "registry-workshop-day-1-74",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/074.jpg",
        "alt": "Registry Workshop: Day 1 photo 74"
      },
      {
        "id": "registry-workshop-day-1-75",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/075.jpg",
        "alt": "Registry Workshop: Day 1 photo 75"
      },
      {
        "id": "registry-workshop-day-1-76",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/076.jpg",
        "alt": "Registry Workshop: Day 1 photo 76"
      },
      {
        "id": "registry-workshop-day-1-77",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/077.jpg",
        "alt": "Registry Workshop: Day 1 photo 77"
      },
      {
        "id": "registry-workshop-day-1-78",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/078.jpg",
        "alt": "Registry Workshop: Day 1 photo 78"
      },
      {
        "id": "registry-workshop-day-1-79",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/079.jpg",
        "alt": "Registry Workshop: Day 1 photo 79"
      },
      {
        "id": "registry-workshop-day-1-80",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/080.jpg",
        "alt": "Registry Workshop: Day 1 photo 80"
      },
      {
        "id": "registry-workshop-day-1-81",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/081.jpg",
        "alt": "Registry Workshop: Day 1 photo 81"
      },
      {
        "id": "registry-workshop-day-1-82",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/082.jpg",
        "alt": "Registry Workshop: Day 1 photo 82"
      },
      {
        "id": "registry-workshop-day-1-83",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/083.jpg",
        "alt": "Registry Workshop: Day 1 photo 83"
      },
      {
        "id": "registry-workshop-day-1-84",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/084.jpg",
        "alt": "Registry Workshop: Day 1 photo 84"
      },
      {
        "id": "registry-workshop-day-1-85",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/085.jpg",
        "alt": "Registry Workshop: Day 1 photo 85"
      },
      {
        "id": "registry-workshop-day-1-86",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/086.jpg",
        "alt": "Registry Workshop: Day 1 photo 86"
      },
      {
        "id": "registry-workshop-day-1-87",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/087.jpg",
        "alt": "Registry Workshop: Day 1 photo 87"
      },
      {
        "id": "registry-workshop-day-1-88",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/088.jpg",
        "alt": "Registry Workshop: Day 1 photo 88"
      },
      {
        "id": "registry-workshop-day-1-89",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/089.jpg",
        "alt": "Registry Workshop: Day 1 photo 89"
      },
      {
        "id": "registry-workshop-day-1-90",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/090.jpg",
        "alt": "Registry Workshop: Day 1 photo 90"
      },
      {
        "id": "registry-workshop-day-1-91",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/091.jpg",
        "alt": "Registry Workshop: Day 1 photo 91"
      },
      {
        "id": "registry-workshop-day-1-92",
        "src": "/images/insiderun/gallery-full/registry-workshop-day-1/092.jpg",
        "alt": "Registry Workshop: Day 1 photo 92"
      }
    ]
  },
  {
    "id": "others",
    "title": "Campus Highlights & Special Moments",
    "photoCount": 17,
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
        "src": "/images/insiderun/gallery-full/others/008.jpg",
        "alt": "Campus Highlights & Special Moments photo 8"
      },
      {
        "id": "others-9",
        "src": "/images/insiderun/gallery-full/others/009.jpg",
        "alt": "Campus Highlights & Special Moments photo 9"
      },
      {
        "id": "others-10",
        "src": "/images/insiderun/gallery-full/others/010.jpg",
        "alt": "Campus Highlights & Special Moments photo 10"
      },
      {
        "id": "others-11",
        "src": "/images/insiderun/gallery-full/others/011.jpg",
        "alt": "Campus Highlights & Special Moments photo 11"
      },
      {
        "id": "others-12",
        "src": "/images/insiderun/gallery-full/others/012.jpg",
        "alt": "Campus Highlights & Special Moments photo 12"
      },
      {
        "id": "others-13",
        "src": "/images/insiderun/gallery-full/others/013.jpg",
        "alt": "Campus Highlights & Special Moments photo 13"
      },
      {
        "id": "others-14",
        "src": "/images/insiderun/gallery-full/others/014.jpg",
        "alt": "Campus Highlights & Special Moments photo 14"
      },
      {
        "id": "others-15",
        "src": "/images/insiderun/gallery-full/others/015.jpg",
        "alt": "Campus Highlights & Special Moments photo 15"
      },
      {
        "id": "others-16",
        "src": "/images/insiderun/gallery-full/others/016.jpg",
        "alt": "Campus Highlights & Special Moments photo 16"
      },
      {
        "id": "others-17",
        "src": "/images/insiderun/gallery-full/others/017.jpg",
        "alt": "Campus Highlights & Special Moments photo 17"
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
    "photoCount": 16,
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
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/004.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 4"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-5",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/005.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 5"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-6",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/006.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 6"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-7",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/007.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 7"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-8",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/008.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 8"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-9",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/009.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 9"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-10",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/010.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 10"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-11",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/011.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 11"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-12",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/012.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 12"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-13",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/013.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 13"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-14",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/014.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 14"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-15",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/015.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 15"
      },
      {
        "id": "service-of-songs-for-adedeji-adeyemi-16",
        "src": "/images/insiderun/gallery-full/service-of-songs-for-adedeji-adeyemi/016.jpg",
        "alt": "Service of Songs for Adedeji Adeyemi photo 16"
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
    "photoCount": 17,
    "category": "Campus & Facilities",
    "coverImage": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/001.jpg",
    "caption": "Public lecture and commissioning of the Church History Research Room in honour of Pastor E.A. Adeboye.",
    "photos": [
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-1",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/001.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 1"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-2",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/002.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 2"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-3",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/003.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 3"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-4",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/004.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 4"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-5",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/005.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 5"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-6",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/006.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 6"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-7",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/007.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 7"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-8",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/008.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 8"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-9",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/009.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 9"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-10",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/010.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 10"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-11",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/011.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 11"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-12",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/012.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 12"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-13",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/013.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 13"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-14",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/014.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 14"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-15",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/015.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 15"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-16",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/016.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 16"
      },
      {
        "id": "public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022-17",
        "src": "/images/insiderun/gallery-full/public-lecture-and-commissioning-of-the-church-history-research-room-in-honor-of-the-visitor-to-the-university-pst-e-a-adeboye-2022/017.jpg",
        "alt": "Church History Research Room Commissioning (2022) photo 17"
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
