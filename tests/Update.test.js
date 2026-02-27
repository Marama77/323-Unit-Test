const { update, MSGS } = require(`../src/Update`);

//kompakte Version, schwerer zu debuggen(?, laut ChatGPT)
test("ADD increases the counter by 1", () => {
    expect(update(MSGS.ADD, { counter: 0 }).counter).toBe(1);
});

test("ADD increases the counter by 1 from 3", () => {
    expect(update(MSGS.ADD, { counter: 3 }).counter).toBe(4);
});

//ausführlichere Version, leicht zu debuggen(?, laut ChatGPT)
test("ADD increases the counter by 1", () => {
    const model = { counter: 0 }; 
    const result = update(MSGS.ADD, model);
    expect(result.counter).toBe(1);
});

test("SUBTRACT decreases the counter by 1", () => {
    expect(update(MSGS.SUBTRACT, { counter: 0}).counter).toBe(-1);
});

test("MSGS contains correct messages", () => {
    expect(MSGS.ADD).toBe("ADD");
    expect(MSGS.SUBTRACT).toBe("SUBTRACT");
});

//Immutability-Test
test("Update does not modify the original model", () => {
    const model = { counter: 0 };
    const result = update(MSGS.ADD, model);

    expect(result).not.toBe(model);
    expect(model.counter).toBe(0);
});

//Unbekannte Nachricht liefert unverändertes Modell (neues Objekt)
test("Unknown message returns unchanged model (new object)", () => {
    const model = { counter: 5 };
    const result = update("UNKNOWN", model);
  
    expect(result).toEqual(model);
    expect(result).not.toBe(model); //neue Referenz
});

//Ursprüngliches Modell wird nicht mutiert (Immutability)
test("Original model is not mutated", () => {
    const model = { counter: 1 };
    update(MSGS.ADD, model);
    expect(model).toEqual({ counter: 1 });
});

//Mehrfache Anwendung von ADD ist korrekt
test("Applying ADD twice increases by 2", () => {
    const model = { counter: 0 };
    const result = update(MSGS.ADD, update(MSGS.ADD, model));
    expect(result.counter).toBe(2);
});

//Unbekannte Nachricht ist idempotent
test("Unknown message is idempotent", () => {
    const model = { counter: 10 };
    const r1 = update("UNKNOWN", model);
    const r2 = update("UNKNOWN", r1);
    expect(r2).toEqual({ counter: 10 });
});

//Funktion ist deterministisch (gleiche Eingabe --> gleiche Ausgabe)
test("update is deterministic", () => {
    const model = { counter: 2 };
    expect(update(MSGS.ADD, model)).toEqual(update(MSGS.ADD, model));
});