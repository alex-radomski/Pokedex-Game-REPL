import { ShallowLocations, State } from "./schemas.js";



export async function commandMapb(state: State) {
    const locations: ShallowLocations = await state.pk.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    if (!state.prevLocationsURL) {
        console.log("YOU'RE ON THE FIRST PAGE OF RESULTS");
    }
    for (const location of locations.results) {
            console.log(location.name);
    }

}