import puppeteer from "puppeteer";
import fs from "fs";

const BASE_URL = "https://www.education.gov.za";
const urls = {
    "Study Guides Grade 10-12": "https://www.education.gov.za/Curriculum/LearningandTeachingSupportMaterials(LTSM)/MindtheGapStudyGuides.aspx",
    "Home Language Books": "https://www.education.gov.za/Curriculum/LearningandTeachingSupportMaterials(LTSM)/GradedReadersandBigBookHL.aspx",
    "Books Grade 1-3": "https://www.education.gov.za/Curriculum/LearningandTeachingSupportMaterials(LTSM)/Workbooks/2020Workbook2.aspx",
    "Books Grade 4-10": "https://www.education.gov.za/Curriculum/LearningandTeachingSupportMaterials(LTSM)/DigitalContent.aspx",
    "Books Grade 12": "https://www.education.gov.za/Curriculum/NationalCurriculumStatementsGradesR-12/2022PATsGrade12.aspx"
};

const books = [];

async function scrapeBooks(category, url, browser) {
    console.log(`\n🔍 Scraping: ${category} from ${url}...`);

    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2" });

    const data = await page.evaluate((BASE_URL) => {
        let bookList = [];

        // Get all book titles
        let bookTitles = [...document.querySelectorAll("a")].map(a => a.textContent.trim()).filter(title => title.length > 5);

        // Get all images
        let imgTags = [...document.querySelectorAll("img")];
        let imageLinks = imgTags
            .map(img => img.src)
            .filter(src => src.includes(".jpg") || src.includes(".png"))
            .map(src => (src.startsWith("http") ? src : BASE_URL + src));

        bookTitles.forEach((title, index) => {
            bookList.push({
                title,
                cover: imageLinks[index] || null,
                view_link: window.location.href,
                category: document.title || "Unknown"
            });
        });

        return bookList;
    }, BASE_URL);

    books.push(...data);
    await page.close();
}

(async () => {
    const browser = await puppeteer.launch({ headless: true });

    for (const [category, url] of Object.entries(urls)) {
        await scrapeBooks(category, url, browser);
    }

    await browser.close();

    // Save books data to JSON file
    fs.writeFileSync("books.json", JSON.stringify(books, null, 2));
    console.log("\n✅ Scraped data saved to books.json!");
})();
