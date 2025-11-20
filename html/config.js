/*=================================================================*\
/* By: 			|	Nevera Development  							|
/* FiveM: 		|	https://forum.cfx.re/u/neveradevelopment		|
/* Discord: 	|	https://discord.gg/NeveraDev/tw28AqrgWU  		|
/*=================================================================*/
/* If you have any problems you can contact us via discord. <3     */


var staff_team = [

	{
		"name":"Ta1zee",
		"image":"https://cdn.discordapp.com/avatars/1270823206416154684/d4a888469557a8fe8ebf5335def28db3?size=1024",
		"rank":"Owner"
	},
    {
		"name":"Chlupatej chleba",
		"image":"https://cdn.discordapp.com/avatars/569065576677507092/a_97318d503a23ddc9447ecdf0fe86ee26?size=1024",
		"rank":"Co-Owner"
	},
    {
		"name":"skinny",
		"image":"https://cdn.discordapp.com/avatars/897800976122142731/78ffea9282830a92ea8ae11d6f1d0140?size=1024",
		"rank":"Developer"
	},
    {
		"name":"oliv$r.",
		"image":"https://cdn.discordapp.com/avatars/1384633932678434846/a_fa7bee6a3b271685884c71d517649de4?size=1024",
		"rank":"Managment"
	},

]

const tipsConfig = [
    {
        title: "Začni sázet ganju!",
        text: "Začni sázet ganju jako ve <b>Schedule I</b> <br> Nejlepší způsob, jak vydělat peníze na Onyx RP, je sázet ganju. Můžeš ji pěstovat, sklízet a prodávat ostatním hráčům. Čím více ganji prodáš, tím více peněz vyděláš. Nezapomeň však být opatrný, protože policie může zasáhnout a zabavit ti tvůj majetek.",
        img: "https://forum-cfx-re.akamaized.net/original/5X/c/7/4/5/c745c6e72e1a531aa364ad48128cdf8cb4da65b8.gif",
        timeout: 10 // seconds
    },
    {
        title: "Ubydli se v Motelu!",
        text: " Ubydli se v Motelu, pokud nemáš vlastní bydlení. Motel nabízí cenově dostupné ubytování s možností pronájmu garáže pro tvé vozidlo. Je to skvělá volba pro nové hráče, kteří ještě nemají vlastní dům nebo byt.",
        img: "https://dunb17ur4ymx4.cloudfront.net/wysiwyg/1031918/0eaaa4cb65748087ef9b1146a01d062547a87b9e.jpg",
        timeout: 10 // seconds
    },
    {
        title: "Aktivuj si VIP!",
        text: "Aktivuj si VIP, abys získal přístup k exkluzivním funkcím a výhodám na serveru. VIP členové mají přístup k speciálním vozidlům, zbraním a dalším herním předmětům.",
        img: "https://forum-cfx-re.akamaized.net/original/5X/d/b/0/1/db01b8a20bded0a9101181a2e6086e1b965fe465.jpeg",
        timeout: 10 // seconds
    },
];



// Staff Settings

const showStaffTeam = true; // true / false
const showTipList = true; // true / false

// orange
// red
// blue
// green
// pink
// purple
const theme = "blue"

// ==== WINTER UPDATE !! ==== \\
const enableWinterUpdate = false
// ==== WINTER UPDATE !! ==== \\





// Social media
const discord = "https://discord.gg/eX3cPmHc"  // If = "" then icon will not show up on screen
const instagram = ""	// https://example.com
const youtube = "" 		// https://example.com
const twitter = "" 		// https://example.com
const tiktok = "https://www.tiktok.com/@onyxx_rp"  		// https://example.com
const facebook = ""		// https://example.com
const twitch = "" 		// https://example.com
const github = "" 		// https://example.com


// Video Settings
const videoBlur = 0
var videoOpacity = 0.3


// Example link: https://www.youtube.com/watch?v=abcdefgh
const youtubeVideo = ""
const showYoutubeVideo = false

// Local Video
const enableLocalVideo = false

// Local audio
const localAudio = true



// HELP //

//-- YOUTBE
//-- LOCAL AUDIO
// if localAudio is true, then loading will load "audio.mp3" file and play it except youtube audio.
// if localAudio is false, then loading will load youtube audio.

//-- LOCAL VIDEO
// if enableLocalVideo is true, then loading will load "video.webm" file and play it except youtube video.
// If localVideo is enabled, showYoutubeVideo is automatically disabled.
// You can only import a video from either YouTube or local. Local video taking priority.

const songs = [
    {
        name: "Dollar Prync - Moje Story",
        file: "audio.mp3"
    },
    {
        name: "EGO - GTA Lifestyle",
        file: "audio1.mp3"
    },
    {
        name: "Pozer - Jersey King",
        file: "audio2.mp3"
    }
];