document.body.style.backgroundColor = 'hotpink';
document.body.style.display = 'flex';
document.body.style.flexDirection = 'column';
document.body.style.justifyContent = 'center';
document.body.style.alignItems = 'center';

var heading = document.createElement("h1");
heading.textContent = "projects";
heading.style.color = 'blue';
document.body.appendChild(heading);

var container = document.createElement("div");
container.style.display = 'flex';
container.style.flexWrap = 'wrap';
container.style.justifyContent = 'center';
document.body.appendChild(container);

for (let i = 1; i <= 18; i++) {
    var box = document.createElement("div");
    box.style.backgroundColor = 'white';
    box.style.color = 'blueviolet';
    box.style.display = 'flex';
    box.style.flexDirection = 'column';
    box.style.justifyContent = 'center';
    box.style.alignItems = 'center';
    box.style.borderRadius = '5px';
    box.style.boxShadow = '5px 5px 15px rgba(0,0,0,0.4)';
    box.style.width = '225px';
    box.style.height = '150px';
    box.style.margin = '10px';

    box.addEventListener("mouseenter", function() {
    this.style.transform = "scale(1.1)";
});

    box.addEventListener("mouseleave", function() {
    this.style.transform = "scale(1)";
});

    var projectx = document.createElement("h2");
    projectx.textContent = "project " + i;
    projectx.style.marginBottom = '0';
    box.appendChild(projectx);

    var name1 = document.createElement("p");
    name1.textContent = "mohamed";
    name1.style.fontWeight = 'bold';
    box.appendChild(name1);

    container.appendChild(box);
}
