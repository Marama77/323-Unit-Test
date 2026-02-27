const { view } = require(`../src/View`);
const { MSGS } = require("../src/Update");

//Anzeige des Counter-Werts ist korrekt
test("view displays the current counter value", () => {
    const dispatch = jest.fn();
    const model = { counter: 5 };
  
    const vdom = view(dispatch, model);
  
    expect(vdom.children[0].children[0].text).toBe("Count: 5");
  });

//View enthält genau zwei Buttons (Increase und Decrease)
test("view contains two buttons", () => {
    const dispatch = jest.fn();
    const model = { counter: 0 };
  
    const vdom = view(dispatch, model);
  
    const buttons = vdom.children[1].children;
    expect(buttons.length).toBe(2);
  });

//Increase-Button dispatcht die ADD-Message
test("clicking Increase dispatches ADD", () => {
    const dispatch = jest.fn();
    const model = { counter: 0 };
  
    const vdom = view(dispatch, model);
    const increaseBtn = vdom.children[1].children[0];
  
    increaseBtn.properties.onclick();
  
    expect(dispatch).toHaveBeenCalledWith(MSGS.ADD);
  });

//Decrease-Button dispatcht die SUBTRACT-Message
test("clicking Decrease dispatches SUBTRACT", () => {
    const dispatch = jest.fn();
    const model = { counter: 0 };
  
    const vdom = view(dispatch, model);
    const decreaseBtn = vdom.children[1].children[1];
  
    decreaseBtn.properties.onclick();
  
    expect(dispatch).toHaveBeenCalledWith(MSGS.SUBTRACT);
  });
