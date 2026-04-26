
node createTable.js

node insert.js --title="Funny cats" --views=1000.5 --category="Animals"
node insert.js --title="Funny dogs" --views=850 --category="Animals"
node insert.js --title="JS tutorial" --views=1200 --category="Education"
node insert.js --title="Football goals" --views=5000 --category="Sport"

node paginate.js --page=1 --size=2
node find.js --search=funny
node group.js
node top.js --top=2