rm -rf /tmp/h/site; mkdir -p /tmp/h/site; cp -r /home/claude/o-nlycrash.github.io/{index.html,firebase-config.js,three.module.min.js,events.json,icono-192.png,manifest.webmanifest} /tmp/h/site/
cp /home/claude/o-nlycrash.github.io/game.js /tmp/h/site/game.js
echo ';window.__ev=(c)=>{try{return eval(c)}catch(e){return "ERR "+e.message}};' >> /tmp/h/site/game.js
