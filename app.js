// 楽曲検索関数
async function searchSongs() {

    // 検索ボックスの入力値を取得
    const keyword = document.getElementById('keyword').value.trim();

    // 結果表示エリアを取得
    const results = document.getElementById('results');

    // 検索中メッセージ表示
    results.innerHTML = '<p>いけいけいっくん</p>';

    try {

        // iTunes Search API のURL作成
        // 「サカナクション + 入力キーワード」で検索
        const url =
            `https://itunes.apple.com/search?term=${encodeURIComponent('サカナクション ' + keyword)}&entity=song&country=JP&lang=ja_jp&limit=50`;

        // API通信
        const res = await fetch(url);

        // JSONへ変換
        const data = await res.json();

        // 検索結果からサカナクションの曲だけ抽出
        const songs = data.results.filter(song =>
            song.artistName.includes('サカナクション')
        );

        // 完全一致で並び替え
        songs.sort((a, b) => {

            const aExact = a.trackName.toLowerCase() === keyword.toLowerCase();
            const bExact = b.trackName.toLowerCase() === keyword.toLowerCase();

            if (aExact && !bExact) return -1;
            if (!aExact && bExact) return 1;

            return 0;
        });

        // 該当曲がない場合
        if (songs.length === 0) {
            results.innerHTML = '<p>該当曲がありません。</p>';
            return;
        }

        // 検索結果表示
        results.innerHTML = songs.map(song => `
            <div class="card">
                <img
                    src="${song.artworkUrl100.replace('100x100', '300x300')}"
                    alt="${song.trackName}"
                >

                <h3>${song.trackName}</h3>

                <p>${song.collectionName || ''}</p>

                <audio controls src="${song.previewUrl}"></audio>
            </div>
        `).join('');

    } catch (e) {

        // エラー内容をコンソールへ出力
        console.error(e);

        // 画面表示
        results.innerHTML =
            '<p>検索に失敗しました。時間を置いて再度お試しください。</p>';
    }
}