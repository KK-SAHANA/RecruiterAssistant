console.log("🔥 LinkedIn Feed Automation Loaded");

chrome.storage.local.get(["likeCount", "commentCount"], async ({ likeCount = 0, commentCount = 0 }) => {
    console.log("➡️ Starting:", likeCount, "Likes &", commentCount, "Comments");

    let liked = 0;
    let commented = 0;
    let scrollTimes = 0;

    const wait = (ms) => new Promise(res => setTimeout(res, ms));

    while ((liked < likeCount || commented < commentCount) && scrollTimes < 10) {
        window.scrollBy(0, window.innerHeight);
        scrollTimes++;

        console.log("⬇️ Scrolling...");
        await wait(2000);

        const posts = document.querySelectorAll("div.feed-shared-update-v2");
        console.log("📌 Posts found:", posts.length);

        for (let post of posts) {
            if (liked < likeCount) {
                const likeBtn = post.querySelector('button[aria-label*="Like"], button[aria-label*="React"]');
                if (likeBtn) {
                    likeBtn.click();
                    liked++;
                    console.log(`👍 Liked ${liked}/${likeCount}`);
                    await wait(2500);
                }
            }

            if (commented < commentCount) {
                const commentBtn = post.querySelector('button[aria-label*="Comment"]');
                if (commentBtn) {
                    commentBtn.click();
                    await wait(2500);

                    const textbox = document.querySelector('div[role="textbox"]');
                    const postBtn = document.querySelector('button[aria-label="Post"]');

                    if (textbox && postBtn) {
                        textbox.innerText = "CFBR 🚀";
                        textbox.dispatchEvent(new Event('input', { bubbles: true }));
                        await wait(1500);

                        postBtn.click();
                        commented++;
                        console.log(`💬 Commented ${commented}/${commentCount}`);
                        await wait(3000);
                    }
                }
            }

            if (liked >= likeCount && commented >= commentCount) break;
        }
    }

    alert(`✔ Task Done!\n👍 Likes: ${liked}/${likeCount}\n💬 Comments: ${commented}/${commentCount}`);
    console.log("🎯 Task Completed!");
});
