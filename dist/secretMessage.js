const url = "https://docs.google.com/document/d/e/2PACX-1vTMOmshQe8YvaRXi6gEPKKlsC6UpFJSMAk4mQjLm_u1gmHdVVTaeh7nBNFBRlui0sTZ-snGwZM4DBCT/pub";
const url2 = "https://docs.google.com/document/d/e/2PACX-1vRPzbNQcx5UriHSbZ-9vmsTow_R6RRe7eyAU60xIF9Dlz-vaHiHNO2TKgDi7jy4ZpTpNqM7EvEcfr_p/pub";
import puppeteer from "puppeteer";
const generateArrayofCoords = async (url) => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        // Go to the target website
        await page.goto(url);
        const allRows = await page.$$("tr");
        const data = await page.evaluate(() => {
            const tds = Array.from(document.querySelectorAll("table tr td p span"));
            return tds.map((td) => td.textContent);
        });
        const coordGroupArray = [];
        data.splice(0, 3);
        while (data.length) {
            const splicedData = data.splice(0, 3);
            coordGroupArray.push(splicedData);
        }
        await browser.close();
        return coordGroupArray;
    }
    catch (error) {
        console.log("Error: ", error);
    }
};
const calculateMaxCoords = (coordArray) => {
    let maxX = 0;
    let maxY = 0;
    coordArray.forEach((coord) => {
        if (+coord[0] >= maxX) {
            maxX = +coord[0];
        }
        if (+coord[2] >= maxY) {
            maxY = +coord[2];
        }
    });
    return { maxX, maxY };
};
const generateEmptyGrid = (maxX, maxY) => {
    const horzArray = new Array(maxX + 1).fill(" ");
    const gridArray = [];
    for (let i = 0; i < maxY + 1; i++) {
        gridArray.push([...horzArray]);
    }
    return gridArray;
};
const secretMessage = async (url) => {
    try {
        const coordArray = await generateArrayofCoords(url);
        const { maxX, maxY } = calculateMaxCoords(coordArray);
        const gridArray = generateEmptyGrid(maxX, maxY);
        for (let i = 0; i < coordArray.length; i++) {
            let xCoord = parseInt(coordArray[i][0]);
            let yCoord = parseInt(coordArray[i][2]);
            let symbol = coordArray[i][1];
            gridArray[yCoord][xCoord] = symbol;
        }
        gridArray.forEach((arr) => console.log(JSON.stringify(arr).replace(/['‘’"“”]/g, "")));
    }
    catch (error) {
        console.log(`Error: ${error}`);
    }
};
// secretMessage(url);
secretMessage(url2);
/*
A third party library, puppeteer, is used to parse the html from the url link.
The function, generateArrayofCoords, using puppeteer, returns an array of arrays.
Each sub-array of this returned value contains three elements, the x and y coordinates and the symbol found at those coordinates
The function, generateEmptyGrid, returns an array filled with a space.
The size of the grid is determined by the max x and y coords.
The function, secretMessage, takes in the url as an argument and executes the functions described above.
It iterates over the empty grid array and populates it with the symbols based on their coordinates.
The grid with symbols is displayed in the console.

*/
//# sourceMappingURL=secretMessage.js.map