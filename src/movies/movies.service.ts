import { Injectable, NotFoundException } from '@nestjs/common';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  private movies: Movie[] = [
    {
      id: 1,
      judul_film: 'Laskar Pelangi',
      tahun: 2008,
      genre: ['Drama', 'Keluarga'],
      descriptions:
        'Kisah inspiratif sekelompok siswa di sebuah sekolah miskin di Belitung yang berjuang untuk pendidikan dan impian mereka.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/1/17/Laskar_Pelangi_film.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/1/17/Laskar_Pelangi_film.jpg',
      ],
    },
    {
      id: 2,
      judul_film: 'Pengabdi Setan',
      tahun: 2017,
      genre: ['Horor', 'Misteri'],
      descriptions:
        'Sebuah keluarga menghadapi teror gaib setelah ibu mereka meninggal, mengungkap rahasia kelam yang berhubungan dengan sebuah sekte.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/e/e1/Pengabdi_Setan_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/e/e1/Pengabdi_Setan_poster.jpg',
      ],
    },
    {
      id: 3,
      judul_film: 'The Raid: Redemption',
      tahun: 2011,
      genre: ['Aksi', 'Thriller'],
      descriptions:
        'Sebuah tim SWAT elit terjebak di sebuah gedung apartemen yang dikuasai oleh gembong narkoba kejam dan pasukannya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/e/ed/The_Raid_Poster.JPG',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/e/ed/The_Raid_Poster.JPG',
      ],
    },
    {
      id: 4,
      judul_film: 'Ada Apa dengan Cinta?',
      tahun: 2002,
      genre: ['Drama', 'Romantis'],
      descriptions:
        'Kisah cinta ikonik antara Cinta dan Rangga di masa SMA, dipenuhi dengan puisi, persahabatan, dan konflik remaja.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/d/d5/Ada-apa-dengan-cinta.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/d/d5/Ada-apa-dengan-cinta.jpg',
      ],
    },
    {
      id: 5,
      judul_film: 'Gundala',
      tahun: 2019,
      genre: ['Aksi', 'Sci-Fi', 'Superhero'],
      descriptions:
        'Sancaka, seorang penjaga keamanan, mendapatkan kekuatan super dari petir dan menjadi pahlawan super Gundala untuk melawan kejahatan.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/d/de/Gundala_%282019%29_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/d/de/Gundala_%282019%29_poster.jpg',
      ],
    },
    {
      id: 6,
      judul_film: 'The Shawshank Redemption',
      tahun: 1994,
      genre: ['Drama'],
      descriptions:
        'Dua orang narapidana menjalin persahabatan selama bertahun-tahun, menemukan pelipur lara dan penebusan melalui tindakan kebaikan.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg',
      ],
    },
    {
      id: 7,
      judul_film: 'The Godfather',
      tahun: 1972,
      genre: ['Kriminal', 'Drama'],
      descriptions:
        'Seorang kepala keluarga dari dinasti kejahatan terorganisir menyerahkan kendali kerajaannya kepada putranya yang enggan.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg',
      ],
    },
    {
      id: 8,
      judul_film: 'The Dark Knight',
      tahun: 2008,
      genre: ['Aksi', 'Kriminal', 'Drama'],
      descriptions:
        'Ketika ancaman yang dikenal sebagai Joker membuat kekacauan di Gotham, Batman harus menerima salah satu ujian psikologis dan fisik terbesarnya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg',
      ],
    },
    {
      id: 9,
      judul_film: 'Pulp Fiction',
      tahun: 1994,
      genre: ['Kriminal', 'Drama'],
      descriptions:
        'Kehidupan dua pembunuh bayaran, seorang petinju, seorang gangster dan istrinya, serta sepasang perampok restoran saling terkait dalam empat kisah kekerasan dan penebusan.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg',
      ],
    },
    {
      id: 10,
      judul_film: 'Forrest Gump',
      tahun: 1994,
      genre: ['Drama', 'Romantis'],
      descriptions:
        'Peristiwa bersejarah dari sudut pandang seorang pria Alabama dengan IQ 75, yang satu-satunya keinginannya adalah bersatu kembali dengan kekasih masa kecilnya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg',
      ],
    },
    {
      id: 11,
      judul_film: 'Inception',
      tahun: 2010,
      genre: ['Aksi', 'Petualangan', 'Sci-Fi'],
      descriptions:
        'Seorang pencuri yang mencuri rahasia perusahaan melalui teknologi berbagi mimpi diberi tugas untuk menanamkan ide ke dalam pikiran seorang CEO.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg',
      ],
    },
    {
      id: 12,
      judul_film: 'The Matrix',
      tahun: 1999,
      genre: ['Aksi', 'Sci-Fi'],
      descriptions:
        'Seorang peretas komputer belajar dari pemberontak misterius tentang sifat sejati realitasnya dan perannya dalam perang melawan para pengendalinya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/c/c1/The_Matrix_Poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/c/c1/The_Matrix_Poster.jpg',
      ],
    },
    {
      id: 13,
      judul_film: 'Fight Club',
      tahun: 1999,
      genre: ['Drama'],
      descriptions:
        'Seorang pekerja kantor yang insomnia dan seorang pembuat sabun membentuk klub pertarungan bawah tanah yang berkembang menjadi sesuatu yang jauh lebih besar.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg',
      ],
    },
    {
      id: 14,
      judul_film: 'Interstellar',
      tahun: 2014,
      genre: ['Petualangan', 'Drama', 'Sci-Fi'],
      descriptions:
        'Sebuah tim penjelajah melakukan perjalanan melalui lubang cacing di luar angkasa dalam upaya untuk memastikan kelangsungan hidup umat manusia.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
      ],
    },
    {
      id: 15,
      judul_film: 'Parasite',
      tahun: 2019,
      genre: ['Komedi', 'Drama', 'Thriller'],
      descriptions:
        'Keserakahan dan diskriminasi kelas mengancam hubungan simbiosis yang baru terbentuk antara keluarga Park yang kaya dan klan Kim yang miskin.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png',
      ],
    },
    {
      id: 16,
      judul_film: 'Spirited Away',
      tahun: 2001,
      genre: ['Animasi', 'Petualangan', 'Keluarga'],
      descriptions:
        'Selama pindah ke pinggiran kota, seorang gadis 10 tahun yang murung berkelana ke dunia yang diperintah oleh dewa, penyihir, dan roh.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png',
      ],
    },
    {
      id: 17,
      judul_film: 'Saving Private Ryan',
      tahun: 1998,
      genre: ['Drama', 'Perang'],
      descriptions:
        'Mengikuti Pendaratan Normandia, sekelompok tentara AS pergi ke belakang garis musuh untuk mengambil seorang prajurit yang saudara-saudaranya telah terbunuh.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/a/ac/Saving_Private_Ryan_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/a/ac/Saving_Private_Ryan_poster.jpg',
      ],
    },
    {
      id: 18,
      judul_film: 'The Green Mile',
      tahun: 1999,
      genre: ['Kriminal', 'Drama', 'Fantasi'],
      descriptions:
        'Kehidupan para penjaga di Death Row dipengaruhi oleh salah satu tahanan mereka: seorang pria kulit hitam yang dituduh melakukan pembunuhan dan pemerkosaan anak.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/e/e2/The_Green_Mile_%28movie_poster%29.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/e/e2/The_Green_Mile_%28movie_poster%29.jpg',
      ],
    },
    {
      id: 19,
      judul_film: 'Gladiator',
      tahun: 2000,
      genre: ['Aksi', 'Petualangan', 'Drama'],
      descriptions:
        'Seorang mantan Jenderal Romawi berangkat untuk membalas dendam terhadap kaisar korup yang membunuh keluarganya dan mengirimnya ke perbudakan.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png',
      ],
    },
    {
      id: 20,
      judul_film: 'The Prestige',
      tahun: 2006,
      genre: ['Drama', 'Misteri', 'Sci-Fi'],
      descriptions:
        'Setelah kecelakaan tragis, dua pesulap panggung terlibat dalam pertempuran untuk menciptakan ilusi pamungkas sambil mengorbankan segalanya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/d/d2/Prestige_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/d/d2/Prestige_poster.jpg',
      ],
    },
    {
      id: 21,
      judul_film: 'The Departed',
      tahun: 2006,
      genre: ['Kriminal', 'Drama', 'Thriller'],
      descriptions:
        'Seorang polisi yang menyamar dan seorang mata-mata di kepolisian berusaha untuk saling mengidentifikasi saat menyusup ke sebuah geng Irlandia.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/5/50/Departed234.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/5/50/Departed234.jpg',
      ],
    },
    {
      id: 22,
      judul_film: 'Whiplash',
      tahun: 2014,
      genre: ['Drama', 'Musik'],
      descriptions:
        'Seorang drummer muda yang menjanjikan mendaftar di sebuah konservatori musik yang kejam di mana mimpinya tentang kehebatan dibimbing oleh seorang instruktur.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/0/01/Whiplash_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/0/01/Whiplash_poster.jpg',
      ],
    },
    {
      id: 23,
      judul_film: 'Joker',
      tahun: 2019,
      genre: ['Kriminal', 'Drama', 'Thriller'],
      descriptions:
        'Seorang komedian yang bermasalah secara mental memulai spiral ke bawah yang mengarah pada penciptaan penjahat ikonik.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg',
      ],
    },
    {
      id: 24,
      judul_film: 'Avengers: Endgame',
      tahun: 2019,
      genre: ['Aksi', 'Petualangan', 'Drama'],
      descriptions:
        'Para pahlawan yang tersisa harus mencari cara untuk membawa kembali sekutu mereka yang telah lenyap untuk pertarungan epik dengan Thanos.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg',
      ],
    },
    {
      id: 25,
      judul_film: 'Coco',
      tahun: 2017,
      genre: ['Animasi', 'Petualangan', 'Keluarga'],
      descriptions:
        'Seorang musisi bercita-cita tinggi, dihadapkan pada larangan musik leluhur keluarganya, memasuki Tanah Orang Mati untuk menemukan kakek buyutnya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg',
      ],
    },
    {
      id: 26,
      judul_film: 'Django Unchained',
      tahun: 2012,
      genre: ['Drama', 'Western'],
      descriptions:
        'Dengan bantuan seorang pemburu hadiah Jerman, seorang budak yang dibebaskan berangkat untuk menyelamatkan istrinya dari seorang pemilik perkebunan Mississippi yang brutal.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/8/8b/Django_Unchained_Poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/8/8b/Django_Unchained_Poster.jpg',
      ],
    },
    {
      id: 27,
      judul_film: 'The Lion King',
      tahun: 1994,
      genre: ['Animasi', 'Petualangan', 'Drama'],
      descriptions:
        'Pangeran singa Simba dan ayahnya menjadi sasaran pamannya yang pahit, yang ingin naik takhta sendiri.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg',
      ],
    },
    {
      id: 28,
      judul_film: 'Alien',
      tahun: 1979,
      genre: ['Horor', 'Sci-Fi'],
      descriptions:
        'Setelah sebuah kapal dagang luar angkasa menerima transmisi tak dikenal sebagai panggilan darurat, salah satu awak diserang oleh bentuk kehidupan misterius.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/c/c3/Alien_movie_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/c/c3/Alien_movie_poster.jpg',
      ],
    },
    {
      id: 29,
      judul_film: 'Back to the Future',
      tahun: 1985,
      genre: ['Petualangan', 'Komedi', 'Sci-Fi'],
      descriptions:
        'Marty McFly, seorang siswa SMA, secara tidak sengaja dikirim tiga puluh tahun ke masa lalu dengan DeLorean penjelajah waktu.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/d/d2/Back_to_the_Future.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/d/d2/Back_to_the_Future.jpg',
      ],
    },
    {
      id: 30,
      judul_film: 'Marlina Si Pembunuh dalam Empat Babak',
      tahun: 2017,
      genre: ['Drama', 'Thriller', 'Western'],
      descriptions:
        'Seorang janda dari Sumba membalas dendam pada sekelompok perampok yang menyerang rumahnya, memulai perjalanan emansipasi dan pemberdayaan.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/1/14/Marlina_%28cover%29.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/1/14/Marlina_%28cover%29.jpg',
      ],
    },
    {
      id: 31,
      judul_film: 'Kucumbu Tubuh Indahku',
      tahun: 2018,
      genre: ['Drama'],
      descriptions:
        'Kisah seorang penari Lengger yang mengeksplorasi identitas gender dan seksualitasnya di tengah masyarakat yang konservatif.',
      thumbnail:
        'https://id.wikipedia.org/wiki/Kucumbu_Tubuh_Indahku#/media/Berkas:Poster_film_KTI.jpg',
      images: [
        'https://id.wikipedia.org/wiki/Kucumbu_Tubuh_Indahku#/media/Berkas:Poster_film_KTI.jpg',
      ],
    },
    {
      id: 32,
      judul_film: 'Impetigore (Perempuan Tanah Jahanam)',
      tahun: 2019,
      genre: ['Horor', 'Misteri', 'Thriller'],
      descriptions:
        'Seorang wanita kembali ke desa leluhurnya untuk mengklaim warisan, hanya untuk menemukan bahwa penduduk desa telah mencoba membunuhnya untuk menghilangkan kutukan.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/0/0e/PTJ_%282019%29.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/0/0e/PTJ_%282019%29.jpg',
      ],
    },
    {
      id: 33,
      judul_film: 'Cek Toko Sebelah',
      tahun: 2016,
      genre: ['Komedi', 'Drama', 'Keluarga'],
      descriptions:
        'Seorang anak yang sukses dalam karirnya diminta oleh ayahnya untuk mewarisi toko kelontong keluarga, yang menyebabkan konflik dengan saudaranya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/2/20/Cek_Toko_Sebelah.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/2/20/Cek_Toko_Sebelah.jpg',
      ],
    },
    {
      id: 34,
      judul_film: 'Dua Garis Biru',
      tahun: 2019,
      genre: ['Drama', 'Keluarga', 'Romantis'],
      descriptions:
        'Dua remaja SMA harus menghadapi konsekuensi dari hubungan mereka ketika mereka mengetahui bahwa sang gadis hamil.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/a/aa/Poster_Dua_Garis_Biru.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/a/aa/Poster_Dua_Garis_Biru.jpg',
      ],
    },
    {
      id: 35,
      judul_film: 'Habibie & Ainun',
      tahun: 2012,
      genre: ['Biografi', 'Drama', 'Romantis'],
      descriptions:
        'Kisah cinta sejati antara B.J. Habibie, presiden ketiga Indonesia, dan istrinya, Hasri Ainun Besari.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/7/74/Habibie_Ainun_Poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/7/74/Habibie_Ainun_Poster.jpg',
      ],
    },
    {
      id: 36,
      judul_film: 'Aruna & Lidahnya',
      tahun: 2018,
      genre: ['Drama', 'Kuliner'],
      descriptions:
        'Seorang ahli epidemiologi melakukan perjalanan kuliner ke berbagai kota di Indonesia sambil menyelidiki kasus flu burung.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/4/4d/Poster_Aruna_%26_Lidahnya.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/4/4d/Poster_Aruna_%26_Lidahnya.jpg',
      ],
    },
    {
      id: 37,
      judul_film: 'Sokola Rimba',
      tahun: 2013,
      genre: ['Biografi', 'Drama'],
      descriptions:
        'Kisah nyata Butet Manurung, seorang aktivis yang mengajar baca tulis kepada anak-anak suku Anak Dalam di hutan Sumatera.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/1/14/Sokola_Rimba.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/1/14/Sokola_Rimba.jpg',
      ],
    },
    {
      id: 38,
      judul_film: 'Nanti Kita Cerita Tentang Hari Ini',
      tahun: 2020,
      genre: ['Drama', 'Keluarga'],
      descriptions:
        'Tiga saudara kandung hidup dalam keluarga yang tampak bahagia, tetapi di bawah permukaan ada trauma dan rahasia yang belum terselesaikan.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/3/37/Nkcthi_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/3/37/Nkcthi_poster.jpg',
      ],
    },
    {
      id: 39,
      judul_film: 'Bumi Manusia',
      tahun: 2019,
      genre: ['Drama', 'Sejarah', 'Romantis'],
      descriptions:
        'Adaptasi dari novel Pramoedya Ananta Toer, berlatar era kolonial Belanda, tentang cinta terlarang antara seorang pribumi terpelajar dan seorang gadis Indo-Belanda.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/5/51/Bumi_Manusia_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/id/5/51/Bumi_Manusia_poster.jpg',
      ],
    },
    {
      id: 40,
      judul_film: 'The Lord of the Rings: The Fellowship of the Ring',
      tahun: 2001,
      genre: ['Aksi', 'Petualangan', 'Drama'],
      descriptions:
        'Seorang Hobbit pemalu dari Shire dan delapan sahabatnya memulai perjalanan untuk menghancurkan Cincin Utama yang kuat dan menyelamatkan Middle-earth.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg',
      ],
    },
    {
      id: 41,
      judul_film: 'Star Wars: Episode V - The Empire Strikes Back',
      tahun: 1980,
      genre: ['Aksi', 'Petualangan', 'Fantasi'],
      descriptions:
        'Setelah para Pemberontak dikalahkan secara brutal oleh Kekaisaran di planet es Hoth, Luke Skywalker memulai pelatihan Jedi dengan Yoda.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/3/3f/The_Empire_Strikes_Back_%281980_film%29.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/3/3f/The_Empire_Strikes_Back_%281980_film%29.jpg',
      ],
    },
    {
      id: 42,
      judul_film: 'Goodfellas',
      tahun: 1990,
      genre: ['Biografi', 'Kriminal', 'Drama'],
      descriptions:
        'Kisah Henry Hill dan kehidupannya di dunia mafia, mencakup hubungannya dengan istrinya Karen Hill dan rekan-rekan mafianya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/7/7b/Goodfellas.jpg',
      images: ['https://upload.wikimedia.org/wikipedia/en/7/7b/Goodfellas.jpg'],
    },
    {
      id: 43,
      judul_film: 'Your Name.',
      tahun: 2016,
      genre: ['Animasi', 'Drama', 'Fantasi'],
      descriptions:
        'Dua orang asing menemukan diri mereka terhubung dengan cara yang aneh. Ketika sebuah koneksi terbentuk, akankah jarak menjadi satu-satunya yang memisahkan mereka?',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png',
      ],
    },
    {
      id: 44,
      judul_film: 'A Silent Voice: The Movie',
      tahun: 2016,
      genre: ['Animasi', 'Drama', 'Romantis'],
      descriptions:
        'Seorang anak laki-laki yang pernah menindas seorang gadis tuli mencoba untuk menebus kesalahannya setelah mereka bertemu kembali di sekolah menengah.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/3/32/A_Silent_Voice_Film_Poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/3/32/A_Silent_Voice_Film_Poster.jpg',
      ],
    },
    {
      id: 45,
      judul_film: 'City of God',
      tahun: 2002,
      genre: ['Kriminal', 'Drama'],
      descriptions:
        'Di daerah kumuh Rio de Janeiro, dua anak laki-laki memilih jalan yang berbeda. Yang satu menjadi fotografer, yang lain menjadi gembong narkoba.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/1/10/CidadedeDeus.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/1/10/CidadedeDeus.jpg',
      ],
    },
    {
      id: 46,
      judul_film: 'Se7en',
      tahun: 1995,
      genre: ['Kriminal', 'Drama', 'Misteri'],
      descriptions:
        'Dua detektif, seorang pemula dan seorang veteran, memburu seorang pembunuh berantai yang menggunakan Tujuh Dosa Mematikan sebagai motifnya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/6/68/Seven_%28movie%29_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/6/68/Seven_%28movie%29_poster.jpg',
      ],
    },
    {
      id: 47,
      judul_film: 'The Silence of the Lambs',
      tahun: 1991,
      genre: ['Kriminal', 'Drama', 'Thriller'],
      descriptions:
        'Seorang kadet FBI muda harus meminta bantuan seorang pembunuh kanibal yang dipenjara dan manipulatif untuk membantunya menangkap pembunuh berantai lain.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg',
      ],
    },
    {
      id: 48,
      judul_film: "It's a Wonderful Life",
      tahun: 1946,
      genre: ['Drama', 'Keluarga', 'Fantasi'],
      descriptions:
        'Seorang malaikat dikirim dari Surga untuk membantu seorang pengusaha yang putus asa dengan menunjukkan kepadanya seperti apa kehidupan jika dia tidak pernah ada.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/commons/2/25/It%27s_a_Wonderful_Life_%281946_poster%29.jpeg',
      images: [
        'https://upload.wikimedia.org/wikipedia/commons/2/25/It%27s_a_Wonderful_Life_%281946_poster%29.jpeg',
      ],
    },
    {
      id: 49,
      judul_film: 'Life Is Beautiful',
      tahun: 1997,
      genre: ['Komedi', 'Drama', 'Romantis'],
      descriptions:
        'Ketika seorang pustakawan Yahudi dan putranya menjadi korban Holocaust, dia menggunakan campuran sempurna antara kemauan, humor, dan imajinasi untuk melindungi putranya.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/id/7/7c/Vitaebella.jpg',
      images: ['https://upload.wikimedia.org/wikipedia/id/7/7c/Vitaebella.jpg'],
    },
    {
      id: 50,
      judul_film: 'Terminator 2: Judgment Day',
      tahun: 1991,
      genre: ['Aksi', 'Sci-Fi'],
      descriptions:
        'Sebuah cyborg, identik dengan yang gagal membunuh ibunya, sekarang harus melindungi putranya yang masih remaja dari cyborg yang lebih canggih dan kuat.',
      thumbnail:
        'https://upload.wikimedia.org/wikipedia/en/8/85/Terminator2poster.jpg',
      images: [
        'https://upload.wikimedia.org/wikipedia/en/8/85/Terminator2poster.jpg',
      ],
    },
  ];

  findAll() {
    return this.movies.map((movie) => ({
      id: movie.id,
      judul_film: movie.judul_film,
      tahun: movie.tahun,
      thumbnail: movie.thumbnail,
    }));
  }

  findOne(id: number) {
    const movie = this.movies.find((movie) => movie.id === id);
    if (!movie) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }
    // Return detail movie
    const { thumbnail, ...detailMovie } = movie;
    return detailMovie;
  }

  search(title: string) {
    const results = this.movies.filter((movie) =>
      movie.judul_film.toLowerCase().includes(title.toLowerCase()),
    );
    return results.map((movie) => ({
      id: movie.id,
      judul_film: movie.judul_film,
      tahun: movie.tahun,
      thumbnail: movie.thumbnail,
    }));
  }
}
