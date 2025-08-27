### Overview  
This code was written to solve an exercise set by an organisation looking for contract coders. A provided url presented a table coded in html, of course. 
Each row of the table contained x and y coordinates plus a symbol to be placed at those coordinates.  The use of a third party library was allowed.  

### My Approach  
I had never done any webpage scraping as it is referred to. At first I tried using a simple fetch on the url and the text method on the response object. This didn't lead me anywhere.
Finally, after some research and testing, I settled on the puppeteer library dedicated to webpage scraping.  

Puppeteer helped me arrive at an array of arrays with each sub-arrays representing a row.

Then I created a grid which was nothing more than another array of arrays. Each sub-array had spaces equivalent to the mximum x coordinate and the number of sub-arrays were equivalent to the 
maximum y coordinate.  The arrays were popluated with a space.

An function would iterate over the puppeteer array and populate the grid with the symbols based on the x and y coordinates for each symbol.  

The final result was viewed in the terminal console. However, it took some manipulation to make any sense of the output. I had to JSON.stringfy the output and remove the quotation marks.  
Next, to view, I maximised the size the console and reduced down the text size to see the hidden message.  


### Code Explanation  
A third party library, puppeteer, is used to parse the html from the url link.  
The function, generateArrayofCoords, using puppeteer, returns an array of arrays.   
Each sub-array of this returned value contains three elements, the x and y coordinates and the symbol found at those coordinates  
The function, generateEmptyGrid, returns an array filled with a space.  
The size of the grid is determined by the max x and y coords.  
The function, secretMessage, takes in the url as an argument and executes the functions described above.  
It iterates over the empty grid array and populates it with the symbols based on their coordinates.  
The grid with symbols is displayed in the console.  
