// ==UserScript==
// @name         快速导出B站收藏列表
// @namespace    https://www.cnblogs.com/toumingbai/p/11399238.html
// @version      0.1
// @description  快速导出B站收藏列表 (封面内联)
// @icon         data:image/x-icon;base64,AAABAAEAICAAAAEAIACoEAAAFgAAACgAAAAgAAAAQAAAAAEAIAAAAAAAABAAABMLAAATCwAAAAAAAAAAAAD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A1qEAANahAADWoQAG1qEAb9ahAMvWoQD01qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD01qEAy9ahAG/WoQAG1qEAANahAADWoQAA1qEAG9ahAM/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahANDWoQAb1qEAANahAAfWoQDQ1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahANHWoQAH1qEAbtahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAG7WoQDH1qEA/9ahAP/WoQD/1qEAtdahABjWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahABvWoQC11qEA/9ahAP/WoQD/1qEAx9ahAPnWoQD/1qEA/9ahAP/WoQAZ1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahABjWoQD/1qEA/9ahAP/WoQDz1qEA/9ahAP/WoQD/1qEA/9ahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEAANahAADWoQAA1qEAANahAErWoQDn1qEA5NahAErWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAErWoQDn1qEA5NahAErWoQAA1qEAANahAADWoQAA1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQAA1qEAANahAADWoQAA1qEA5tahAP/WoQD/1qEA59ahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEA5tahAP/WoQD/1qEA59ahAADWoQAA1qEAANahAADWoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAADWoQAA1qEAANahAADWoQD/1qEA/9ahAP/WoQD/1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQD/1qEA/9ahAP/WoQD/1qEAANahAADWoQAA1qEAANahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEAANahAADWoQAA1qEAANahAP/WoQD/1qEA/9ahAP/WoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAP/WoQD/1qEA/9ahAP/WoQAA1qEAANahAADWoQAA1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQAA1qEAANahAADWoQAA1qEA5tahAP/WoQD/1qEA5tahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEA5tahAP/WoQD/1qEA5tahAADWoQAA1qEAANahAADWoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAADWoQAA1qEAANahAADWoQBJ1qEA5tahAObWoQBJ1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQBJ1qEA5tahAObWoQBJ1qEAANahAADWoQAA1qEAANahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQD/1qEA/9ahAP/WoQD/1qEA+dahAP/WoQD/1qEA/9ahABnWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAGdahAP/WoQD/1qEA/9ahAPjWoQDH1qEA/9ahAP/WoQD/1qEAttahABnWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahABnWoQC21qEA/9ahAP/WoQD/1qEAx9ahAG3WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQBt1qEABtahAM/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA0NahAAfWoQAA1qEAG9ahAM/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAM/WoQAb1qEAANahAADWoQAA1qEABtahAG7WoQDH1qEA89ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA/9ahAP/WoQD/1qEA89ahAMfWoQBu1qEABtahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEADtahAMXWoQD/1qEA/9ahAP/WoQD/1qEAxdahAA/WoQAA1qEAANahAADWoQAA1qEADtahAMXWoQD/1qEA/9ahAP/WoQD/1qEAxdahAA/WoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAAbWoQDF1qEA/9ahAP/WoQD/1qEA/9ahAMXWoQAP1qEAANahAADWoQAA1qEAANahAADWoQAA1qEADtahAMXWoQD/1qEA/9ahAP/WoQD/1qEAxdahAAbWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAYtahAP/WoQD/1qEA/9ahAP/WoQDF1qEADtahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEADtahAMXWoQD/1qEA/9ahAP/WoQD/1qEAY9ahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQBf1qEA/9ahAP/WoQD/1qEAxdahAA7WoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEADtahAMXWoQD/1qEA/9ahAP/WoQBf1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAATWoQCg1qEA6tahAKjWoQAO1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEAANahAADWoQAA1qEADtahAKjWoQDr1qEAoNahAATWoQAA1qEAANahAADWoQAA1qEAAP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A///////////AAAADgAAAAQAAAAAAAAAAA///wAf//+AP///wD///8A////AP///wDw/w8A8P8PAPD/DwDw/w8A8P8PAPD/DwD///8A////AH///gA///wAAAAAAAAAAAgAAAAcAAAAP8A8A/+AfgH/gP8B/4H/gf+D/8H/////8=
// @author       鱼肉真好吃 deepseek
// @match        https://space.bilibili.com/*
// @grant        GM_xmlhttpRequest
// @connect      hdslb.com
// @connect      bilibili.com
// ==/UserScript==

(function () {
    'use strict';

    const DEBUG = false;

    // 防止重复点击
    let running = false;

    // 按钮图标 + 文案
    const BILI_ICON =
        '<img src="https://www.bilibili.com/favicon.ico" ' +
        'style="width:16px;height:16px;vertical-align:middle;margin-right:6px;" ' +
        'onerror="this.style.display=\'none\'">';
    const LABEL_IDLE = BILI_ICON + '导出收藏列表';

    // ============================================================
    // 1. 创建悬浮按钮
    // ============================================================
    const btn = document.createElement('button');
    btn.innerHTML = LABEL_IDLE;

    Object.assign(btn.style, {
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        zIndex: '9999',
        padding: '8px 16px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        border: 'none',
        borderRadius: '6px',
        background: '#fb7299',
        color: '#fff',
        fontSize: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
    });

    btn.addEventListener('click', function () {
        if (running) return;
        running = true;
        btn.disabled = true;
        btn.style.opacity = '0.7';
        btn.innerHTML = BILI_ICON + '采集数据中...';
        启动();
    });

    document.body.appendChild(btn);

    // ============================================================
    // 2. 封面查找：从标题链接向上找"只含一张图"的祖先
    //    返回远程 URL（不是 base64，base64 在完成阶段统一转）
    // ============================================================
    function 找封面(node) {
        let cur = node.parentElement;

        for (let i = 0; i < 10 && cur; i++) {
            const imgs = cur.querySelectorAll('img');

            if (imgs.length === 1) {
                const img = imgs[0];
                let src = img.getAttribute('src') || '';
                if (src.startsWith('data:')) {
                    src = img.getAttribute('data-src') || '';
                }
                if (src.startsWith('//')) src = 'https:' + src;
                if (src) return src;
            }

            if (imgs.length > 1) break;

            cur = cur.parentElement;
        }

        return '';
    }

    // ============================================================
    // 3. 采集当前页：返回结构化数组，而不是直接拼 HTML
    //    结构：{ title, url, cover }
    // ============================================================
    function 获取当前页数据() {
        const items = [];

        const nodeList = document.querySelectorAll(
            "#app > main > div.space-favlist > div.favlist-main > div.fav-list-main > div.items a:not([class])"
        );

        Array.from(nodeList).forEach(node => {
            const href = node.getAttribute('href');
            if (!href) return;

            const cleanHref = href.match(/[^?]+/)[0];

            let fullUrl;
            if (cleanHref.startsWith('//')) {
                fullUrl = 'https:' + cleanHref;
            } else if (cleanHref.startsWith('/')) {
                fullUrl = 'https://space.bilibili.com' + cleanHref;
            } else {
                fullUrl = cleanHref;
            }

            const cover = 找封面(node);

            if (DEBUG && !cover) {
                console.warn('⚠️ 未找到封面的标题:', node.innerText);
            }

            items.push({
                title: node.innerText,
                url: fullUrl,
                cover: cover
            });
        });

        return items;
    }

    // ============================================================
    // 4. 判断下一页
    // ============================================================
    function 判断下一页是否存在() {
        const btns   = document.querySelectorAll('button.vui_pagenation--btn-side');
        const d_btns = document.querySelectorAll('button.vui_pagenation--btn-side[disabled]');

        if (btns.length === 0) return '';
        if (btns.length === 2 && d_btns.length === 2) return '';

        if (d_btns.length === 1) {
            if (d_btns[0].textContent.trim() === '上一页') return btns[1];
            if (d_btns[0].textContent.trim() === '下一页') return '';
        }

        return btns[1];
    }

    // ============================================================
    // 5. 用 GM_xmlhttpRequest 下载图片并转 base64
    //    必须用 GM_xmlhttpRequest 而不是 fetch：
    //    B 站图片 CDN 不返回 Access-Control-Allow-Origin，
    //    普通 fetch 会被 CORS 拦截，转 dataURL 也会 taint canvas
    // ============================================================
    function 图片转base64(url) {
        return new Promise(resolve => {
            GM_xmlhttpRequest({
                method: 'GET',
                url: url,
                responseType: 'blob',
                timeout: 15000,
                onload: res => {
                    if (res.status === 200 && res.response) {
                        const reader = new FileReader();
                        reader.onloadend = () => resolve(reader.result);
                        reader.onerror   = () => resolve(url); // 失败保留原 URL
                        reader.readAsDataURL(res.response);
                    } else {
                        resolve(url);
                    }
                },
                onerror:   () => resolve(url),
                ontimeout: () => resolve(url)
            });
        });
    }

    // ============================================================
    // 6. 批量转换封面（每批 5 个并发，兼顾速度和内存）
    // ============================================================
    async function 批量内联封面(items) {
        const 需要转换 = items.filter(it => it.cover);
        const total = 需要转换.length;
        let done = 0;

        const BATCH = 5;

        for (let i = 0; i < 需要转换.length; i += BATCH) {
            const batch = 需要转换.slice(i, i + BATCH);

            await Promise.all(batch.map(async item => {
                item.cover = await 图片转base64(item.cover);
            }));

            done += batch.length;
            btn.innerHTML = BILI_ICON + `处理封面 ${done}/${total}`;
        }
    }

    // ============================================================
    // 7. 生成文件名
    // ============================================================
    function 生成文件名() {
        const d = new Date();
        const pad = n => String(n).padStart(2, '0');
        return 'B站收藏导出_' +
            d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '_' +
            pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds()) +
            '.html';
    }

    // ============================================================
    // 8. 在新窗口挂"保存为 HTML"按钮
    // ============================================================
    function 添加保存按钮(w) {
        const saveBtn = w.document.createElement('button');
        saveBtn.textContent = '💾 保存为 HTML 文件';

        Object.assign(saveBtn.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: '9999',
            padding: '10px 20px',
            cursor: 'pointer',
            border: 'none',
            borderRadius: '6px',
            background: '#fb7299',
            color: '#fff',
            fontSize: '14px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
        });

        saveBtn.addEventListener('click', () => {
            // 临时移除按钮，避免被一起存进文件
            const parent = saveBtn.parentNode;
            saveBtn.remove();

            const html = '<!DOCTYPE html>\n' + w.document.documentElement.outerHTML;

            if (parent) parent.appendChild(saveBtn);

            const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
            const url  = URL.createObjectURL(blob);

            const a = w.document.createElement('a');
            a.href = url;
            a.download = 生成文件名();
            w.document.body.appendChild(a);
            a.click();
            w.document.body.removeChild(a);

            setTimeout(() => URL.revokeObjectURL(url), 1000);

            saveBtn.textContent = '✅ 已保存';
            setTimeout(() => { saveBtn.textContent = '💾 保存为 HTML 文件'; }, 2000);
        });

        w.document.body.appendChild(saveBtn);
    }

    // ============================================================
    // 9. 主流程
    // ============================================================
    function 启动() {
        const 所有数据 = [];

        function 采集当前页() {
            所有数据.push(...获取当前页数据());

            const 下一页 = 判断下一页是否存在();
            if (下一页 === '') {
                完成();
                return;
            }

            下一页.click();
            setTimeout(采集当前页, 5000);
        }

        // 完成阶段：先转换封面，再生成 HTML 并打开窗口
        async function 完成() {
            // ---------- 9.1 内联封面 ----------
            btn.innerHTML = BILI_ICON + '处理封面 0/0...';
            await 批量内联封面(所有数据);

            // ---------- 9.2 拼 HTML ----------
            let html = '';
            所有数据.forEach(item => {
                html += item.title + '<br>';
                if (item.cover) {
                    html += '<img src="' + item.cover + '" style="max-width:200px;max-height:120px;"><br>';
                }
                html += '<a href="' + item.url + '" target="_blank">' + item.url + '</a><br><br>';
            });

            // ---------- 9.3 打开新窗口 ----------
            const w = window.open('', '_blank');
            if (!w) {
                alert('弹窗被拦截，请允许本站弹窗后重试');
                重置按钮();
                return;
            }

            w.document.write(
                '<meta charset="utf-8">' +
                '<title>B站收藏导出</title>' +
                '<body style="font-family:sans-serif;line-height:1.6;max-width:1000px;margin:20px auto;padding:0 20px 80px;">' +
                html +
                '</body>'
            );
            w.document.close();

            setTimeout(() => 添加保存按钮(w), 0);

            重置按钮();
        }

        function 重置按钮() {
            running = false;
            btn.disabled = false;
            btn.style.opacity = '1';
            btn.innerHTML = LABEL_IDLE;
        }

        采集当前页();
    }
})();