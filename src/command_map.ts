import { ShallowLocations, State } from "./schemas.js";



export async function commandMap(state: State) {
    const locations: ShallowLocations = await state.pk.fetchLocations(state.nextLocationsURL);
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    if (!state.prevLocationsURL) {
        console.log("YOU'RE ON THE FIRST PAGE OF RESULTS");
    }
    if (!state.nextLocationsURL) {
        console.log("YOU'RE ON THE LAST PAGE OF RESULTS");
    }
    for (const location of locations.results) {
            console.log(location.name);
    }
}