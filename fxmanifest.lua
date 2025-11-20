shared_script '@WaveShield/resource/include.lua'

shared_script '@basic_car/shared_fg-obfuscated.lua'
shared_script '@basic_car/ai_module_fg-obfuscated.lua'
shared_script '@basic_car/shared_fg-obfuscated.lua'
shared_script '@basic_car/ai_module_fg-obfuscated.lua'
fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'SK8 Development'
description '[FREE] Loading Screen'
version '1.0'

loadscreen_manual_shutdown "yes"
loadscreen 'html/index.html'
loadscreen_cursor "yes"

client_script "client.lua"

files {
    'html/audio.mp3',
    'html/audio1.mp3',
    'html/video.webm',
    'html/index.html',
    'html/config.js',
    'html/assets/js/**',
    'html/assets/css/**',
    'html/assets/img/**'
}