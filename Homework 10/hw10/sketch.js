function setup() {
    
    createCanvas(800, 600);
    // x variables for the stars to change
    circXOne = 100;
    circXTwo = 300;
    circXThree = 500;
    circXFour = 700;

    
}

// I made a nature scene of some trees, a moon, and stars
function draw() {
    background(220);

    // sky
    // shape 1/15, color 1/10
    fill(48, 66, 179);
    rect(0, 0, 800, 300);
    // ground

    // shape 2/15, color 2/10
    fill(36, 120, 36);
    rect(0, 300, 800, 300);

    // stars
    // shape 3/15, color 3/10
    fill(255, 255, 255);
    circle(circXOne, 100, 10);
    // shape 4/15, color 4/10
    fill(250, 252, 170);
    circle(circXTwo, 150, 10);
    // shape 5/15
    fill(255, 255, 255);
    // shape 6/15
    circle(circXThree, 60, 10);
    fill(250, 252, 170);
    // shape 7/15
    circle(circXFour, 120, 10);

    // adds to the x value of each star then resets it once it gets off canvas
    circXOne = circXOne + 0.5;
    circXTwo = circXTwo + 0.5;
    circXThree = circXThree + 0.5;
    circXFour = circXFour + 0.5;


    if (circXOne >= 805)
    {
        circXOne = -5;
    }

    if (circXTwo >= 805)
    {
        circXTwo = -5;
    }

    if (circXThree >= 805)
    {
        circXThree = -5;
    }

    if (circXFour >= 805)
    {
        circXFour = -5;
    }

    // trees

    // shape 8/15, color 5/10
    fill(121, 179, 121);
    // shape 9/15
    triangle(400, 100, 350, 200, 450, 200);
    // shape 10/15
    triangle(400, 170, 330, 230, 470, 230);
    // shape 11/15
    triangle(400, 200, 330, 260, 470, 260);
    // shape 12/15, color 6/10
    fill(99, 76, 38);
    rect(390, 260, 20, 40);
    

    fill(121, 179, 121);
    // shape 13/15
    triangle(150, 150, 75, 300, 225, 300);
    //shape 14/15
    triangle(150, 255, 45, 345, 255, 345);
    // shape 15/15
    triangle(150, 300, 45, 390, 255, 390);
    fill(99, 76, 38);
    rect(135, 390, 30, 60);

    // last tree, extra shapes
    fill(121, 179, 121);
    triangle(650, 160, 550, 360, 750, 360);
    triangle(650, 300, 510, 420, 790, 420);
    triangle(650, 360, 510, 480, 790, 480);
    fill(99, 76, 38);
    rect(630, 480, 40, 80);

    
    // moon
    // color 7/10
    fill(242, 237, 229);
    circle(mouseX, mouseY, 80);
    // color 8/10
    fill(163, 161, 158);
    circle(mouseX + 10, mouseY - 20, 20);
    // color 9/10
    fill(161, 158, 154);
    circle(mouseX - 15, mouseY + 10, 30);
    // color 10/10
    fill(153, 149, 143);
    circle(mouseX + 20, mouseY + 5, 5);

}
