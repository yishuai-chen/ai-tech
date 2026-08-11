(function () {
    "use strict";


    const params = new URLSearchParams(window.location.search);
    const courseId = params.get("course");
    const bookMode = params.get("book") || "";
    let course;
    const content = document.getElementById("book-content");
    const nav = document.getElementById("book-nav");
    const brand = document.getElementById("book-brand");
    const home = document.getElementById("book-home");
    const pager = document.getElementById("book-pager");
    const siteRoot = new URL("../", window.location.href);
    const navScrollStorageKey = "book-nav-scroll:" + (courseId || "") + ":" + bookMode;
    const navPreserveStorageKey = "book-nav-preserve:" + (courseId || "") + ":" + bookMode;

    function saveNavigationScroll() {
        try {
            sessionStorage.setItem(navScrollStorageKey, String(nav.scrollTop));
        } catch (error) {
            // Reading still works when session storage is unavailable.
        }
    }

    function restoreNavigationScroll() {
        try {
            const saved = sessionStorage.getItem(navScrollStorageKey);
            if (saved !== null) nav.scrollTop = Number(saved) || 0;
        } catch (error) {
            // Reading still works when session storage is unavailable.
        }
    }

    function focusCurrentNavigation() {
        const current = nav.querySelector("a.is-current");
        if (!current) return;
        const targetTop = current.offsetTop - (nav.clientHeight - current.offsetHeight) / 2;
        nav.scrollTop = Math.max(0, targetTop);
    }

    function positionNavigation() {
        try {
            const preserve = sessionStorage.getItem(navPreserveStorageKey) === "1";
            sessionStorage.removeItem(navPreserveStorageKey);
            if (preserve) restoreNavigationScroll();
            else focusCurrentNavigation();
        } catch (error) {
            focusCurrentNavigation();
        }
    }

    nav.addEventListener("click", (event) => {
        const link = event.target.closest("a");
        if (link && nav.contains(link)) {
            saveNavigationScroll();
            try {
                sessionStorage.setItem(navPreserveStorageKey, "1");
            } catch (error) {
                // Reading still works when session storage is unavailable.
            }
        }
    });

    function status(message, error) {
        content.innerHTML = "";
        const paragraph = document.createElement("p");
        paragraph.className = "book-status" + (error ? " is-error" : "");
        paragraph.textContent = message;
        content.appendChild(paragraph);
    }

    function readerUrl(courseName, path) {
        const scope = bookMode ? "&book=" + encodeURIComponent(bookMode) : "";
        return "book-reader.html?course=" + encodeURIComponent(courseName) + "&p=" + encodeURIComponent(path) + scope;
    }

    function removeFrontMatter(markdown) {
        const match = markdown.match(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n/);
        return match ? markdown.slice(match[0].length) : markdown;
    }

    function frontMatterTitle(markdown) {
        const match = markdown.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n/);
        if (!match) return "";
        const title = match[1].match(/^title:\s*(.+?)\s*$/m);
        return title ? title[1].replace(/^['"]|['"]$/g, "") : "";
    }

    function safeFragment(html) {
        const template = document.createElement("template");
        template.innerHTML = html;
        template.content.querySelectorAll("script, iframe, object, embed, form").forEach((node) => node.remove());
        template.content.querySelectorAll("*").forEach((node) => {
            Array.from(node.attributes).forEach((attribute) => {
                const name = attribute.name.toLowerCase();
                const value = attribute.value.trim().toLowerCase();
                if (name.startsWith("on") || ((name === "href" || name === "src") && value.startsWith("javascript:"))) node.removeAttribute(attribute.name);
            });
        });
        return template.content;
    }

    function internalMarkdownPath(target, root) {
        if (target.origin !== window.location.origin || !target.pathname.startsWith(root.pathname)) return null;
        let relative = decodeURIComponent(target.pathname.slice(root.pathname.length));
        if (!relative || relative.endsWith("/")) relative += "index.md";
        if (!/\.[a-z0-9]+$/i.test(relative)) relative += ".md";
        if (!/\.md$/i.test(relative)) return null;
        return relative;
    }

    function normalizeLinks(fragment, sourceUrl, root) {
        fragment.querySelectorAll("img[src]").forEach((image) => {
            image.src = new URL(image.getAttribute("src"), sourceUrl).href;
            image.loading = "lazy";
        });
        fragment.querySelectorAll("video[src], video source[src]").forEach((source) => {
            source.src = new URL(source.getAttribute("src"), sourceUrl).href;
        });
        fragment.querySelectorAll("a[href]").forEach((link) => {
            const raw = link.getAttribute("href");
            if (!raw || raw.startsWith("#")) return;
            const target = new URL(raw, sourceUrl);
            const relative = internalMarkdownPath(target, root);
            if (relative) {
                link.href = readerUrl(courseId, relative) + target.hash;
            } else {
                link.href = target.href;
                if (target.origin !== window.location.origin) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
            }
        });
    }

    function parseMarkdown(markdown, sourceUrl, root) {
        const cleaned = removeFrontMatter(markdown.replace(/^\uFEFF/, ""));
        const fragment = safeFragment(marked.parse(cleaned, { gfm: true, breaks: false }));
        normalizeLinks(fragment, sourceUrl, root);
        return fragment;
    }

    function renderMath() {
        if (window.renderMathInElement) {
            renderMathInElement(content, { delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "$", right: "$", display: false },
                { left: "\\[", right: "\\]", display: true },
                { left: "\\(", right: "\\)", display: false }
            ] });
        }
    }

    function makeNavigation(catalogMarkdown, catalogUrl, root, currentPath) {
        const fragment = parseMarkdown(catalogMarkdown, catalogUrl, root);
        const list = fragment.querySelector("ol, ul");
        if (!list) return [];
        nav.innerHTML = '<p class="book-nav-title">课程目录</p>';
        nav.appendChild(list);
        const links = Array.from(nav.querySelectorAll("a"));
        links.forEach((link) => {
            const path = new URL(link.href).searchParams.get("p");
            if (path === currentPath) link.classList.add("is-current");
        });
        requestAnimationFrame(positionNavigation);
        return links;
    }

    function makePager(links, currentPath) {
        const index = links.findIndex((link) => new URL(link.href).searchParams.get("p") === currentPath);
        if (index < 0) return;
        pager.innerHTML = "";
        const previous = links[index - 1];
        const next = links[index + 1];
        if (previous) { const link = previous.cloneNode(true); link.textContent = "← " + previous.textContent; pager.appendChild(link); }
        if (next) { const link = next.cloneNode(true); link.textContent = next.textContent + " →"; pager.appendChild(link); }
    }

    function courseMapLink(anchor, homeUrl) {
        const target = new URL(anchor.getAttribute("href"), homeUrl);
        const targetParams = new URLSearchParams(target.search);
        if (target.pathname.endsWith("/book-reader.html") && targetParams.get("course") === courseId) return targetParams.get("p");
        return null;
    }

    function makeCourseMapNavigation(homeMarkup, homeUrl, currentPath) {
        const template = document.createElement("template");
        template.innerHTML = homeMarkup;
        const list = document.createElement("ul");
        const links = [];
        template.content.querySelectorAll("article.card").forEach((card) => {
            const section = document.createElement("li");
            const heading = card.querySelector("h3");
            section.textContent = heading ? heading.textContent.trim() : "阅读材料";
            const children = document.createElement("ul");
            card.querySelectorAll("a[href]").forEach((anchor) => {
                const path = courseMapLink(anchor, homeUrl);
                if (!path) return;
                const item = document.createElement("li");
                const link = document.createElement("a");
                link.href = readerUrl(courseId, path);
                link.textContent = anchor.textContent.trim();
                if (path === currentPath) link.classList.add("is-current");
                item.appendChild(link);
                children.appendChild(item);
                links.push(link);
            });
            if (children.childElementCount) { section.appendChild(children); list.appendChild(section); }
        });
        if (!list.childElementCount) return [];
        nav.innerHTML = '<p class="book-nav-title">课程地图</p>';
        nav.appendChild(list);
        requestAnimationFrame(positionNavigation);
        return links;
    }

    async function initializeReader() {
        if (!courseId || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(courseId)) {
            status("未找到课程。请从课程首页进入阅读材料。", true);
            return;
        }
        status("正在载入课程配置……");
        try {
            const response = await fetch(new URL(courseId + "/book-config.json", siteRoot));
            if (!response.ok) throw new Error("HTTP " + response.status);
            course = await response.json();
        } catch (error) {
            status("无法读取课程配置：" + error.message, true);
            return;
        }
        if (!course.title || !course.home) {
            status("课程配置不完整。请检查 book-config.json。", true);
            return;
        }

        const courseRoot = new URL(courseId + "/", siteRoot);
        const sourcePath = params.get("p") || course.catalog || "index.md";
        const root = courseRoot;
        const sourceUrl = new URL(sourcePath, root);
        const relativePath = internalMarkdownPath(sourceUrl, root);
        if (!relativePath) { status("只能读取该课程目录中的 Markdown 文件。", true); return; }

        const homeUrl = new URL(course.home, courseRoot);
        brand.textContent = "探问教育 / 课程总览";
        home.href = homeUrl.href;
        document.title = "阅读｜" + course.title;
        status("正在载入讲稿……");

        const chapter = fetch(sourceUrl).then((response) => {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return response.text();
        });
        const matchedCatalog = (course.bookCatalogs || []).find((item) => relativePath.startsWith(item.prefix));
        const modeCatalog = course.bookCatalogsByMode && course.bookCatalogsByMode[bookMode];
        const bookCatalog = modeCatalog || (bookMode === "all" && course.fullBookCatalog)
            ? (modeCatalog || course.fullBookCatalog)
            : (matchedCatalog ? matchedCatalog.catalog : (course.bookCatalog && relativePath.startsWith(course.bookCatalog.prefix) ? course.bookCatalog.catalog : ""));
        const catalogPath = bookCatalog || course.catalog || "";
        const catalog = catalogPath ? fetch(new URL(catalogPath, root)).then((response) => response.ok ? response.text() : "") : Promise.resolve("");
        const courseMap = !catalogPath && course.courseMap ? fetch(homeUrl).then((response) => response.ok ? response.text() : "") : Promise.resolve("");

        const [markdown, catalogMarkdown, courseMapMarkup] = await Promise.all([chapter, catalog, courseMap]);
            const fragment = parseMarkdown(markdown, sourceUrl, root);
            const pageTitle = frontMatterTitle(markdown);
            content.innerHTML = "";
            const label = document.createElement("p");
            label.className = "book-meta";
            label.textContent = course.title + " / " + relativePath.replace(/\.md$/i, "");
            content.appendChild(label);
            if (pageTitle) {
                const title = document.createElement("h1");
                title.textContent = pageTitle;
                content.appendChild(title);
            }
            content.appendChild(fragment);
            const heading = content.querySelector("h1, h2");
            if (heading) document.title = heading.textContent.trim() + "｜" + course.title;
            renderMath();
            if (catalogMarkdown) makePager(makeNavigation(catalogMarkdown, new URL(catalogPath, root), root, relativePath), relativePath);
            if (courseMapMarkup) makePager(makeCourseMapNavigation(courseMapMarkup, homeUrl, relativePath), relativePath);
    }

    initializeReader().catch((error) => status("无法读取该材料：" + error.message, true));
}());
