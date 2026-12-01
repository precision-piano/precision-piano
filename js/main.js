(function () {
	var header = document.getElementById("mainHeader");

	function changeHeader() {
		var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
		header.classList.toggle("header-background", scrollTop >= 50 || document.body.classList.contains("nav-open"));
	}

	window.addEventListener("scroll", changeHeader, { passive: true });

	changeHeader();

	document.getElementById("open-nav").addEventListener("click", function (event) {
		event.preventDefault();
		document.body.classList.toggle("nav-open");
		changeHeader();
	});

	document.querySelectorAll('a[href*="#"]').forEach(function (link) {
		link.addEventListener("click", function (event) {
			// Ignore links with no real anchor (such as the menu button, href="#")
			if (link.hash.length > 1 && link.pathname === window.location.pathname) {
				var target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
				if (target) {
					event.preventDefault();
					target.scrollIntoView({ behavior: "smooth" });
				}
			}
		});
	});
})();
