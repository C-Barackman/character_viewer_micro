import express from "express";

const app = express();
const PORT = 5548;
app.use(express.json());

app.post("/character_view/w&w", (req, res) => {
    const player = req.body;

    const view = `
    ==============================
            Player Sheet
    ==============================

    Name: ${player.name} the ${player.archetype}

    Health: ${player.current_health}/${player.max_health}
    
    Mana: ${player.current_mana}/${player.max_mana}
    
    Defense:
        Physical: ${player.phys_defense}
        Magical: ${player.magic_defense}
    
    Abilities:
    ${player.abilities.map(a => `  • ${a}`).join("\n    ")}

    ==============================
    `;

    res.json({view});
});

app.listen(PORT, () =>{
    console.log(`Randomizer Microservice is running on port ${PORT}`);
});