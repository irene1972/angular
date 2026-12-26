interface AudioPlayer{
    audioVolume:number;
    songDuration:number;
    song:string;
    details:Details;
};

interface Details{
    author:string;
    year:number;
};

const audioPlayer:AudioPlayer={
    audioVolume:90,
    songDuration:36,
    song:'Mess',
    details:{
        author:'Ed Sheeran',
        year:2015
    }
};

const {song:anotherSong,details}=audioPlayer;
const {author}=details;

console.log('Song',anotherSong);
console.log('Author',author);




const [,,p3='Not found']:string[]=['Goku', 'Vegeta'];

console.log('Personaje 3',p3);



export{};