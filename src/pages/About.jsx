function About() {
    return (
        <div>

            {/* 名前・活動紹介 */}
            <section style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "40px",
                padding: "40px"
            }}>

                {/* 左側：文章 */}
                <div style={{ flex: 1 }}>
                    <h1>あすきの</h1>
                    <h2>気になる日常クリエイター</h2>

                    <p>
                        なんか気になる。
                        そんな日常の小さな発見を発信しています。
                    </p>

                    <p>
                        漫画・イラスト・日常の気づきなど、
                        自分なりの視点で表現しています。
                    </p>
                </div>

                {/* 右側：GIF */}
                <div style={{ flex: 1, textAlign: "center" }}>
                    <img
                        src="/animations/animation01.gif"
                        alt="あすきの"
                        style={{
                            width: "100%",
                            maxWidth: "400px",
                            height: "auto"
                        }}
                    />
                </div>

            </section>

            {/* あすきのできること */}
            <section style={{
                maxWidth: "720px",
                margin: "0 auto",
                padding: "24px 24px 64px",
                lineHeight: 1.8,
                textAlign: "left"
            }}>
                <h2>あすきのできること</h2>
                <p>日常の小さな気づきから、いろいろな表現を生み出しています。</p>

                <hr />

                <ul style={{ listStyle: "none", padding: 0, margin: "16px 0" }}>
                    <li style={{ marginBottom: "8px" }}><strong>発見する</strong>：何気ない日常の違和感や面白さを見つける。</li>
                    <li style={{ marginBottom: "8px" }}><strong>描く</strong>：漫画やイラストで表現する。</li>
                    <li style={{ marginBottom: "8px" }}><strong>考える</strong>：気になった理由や自分なりの考えを言葉にする。</li>
                    <li style={{ marginBottom: "8px" }}><strong>つくる</strong>：Webサイトや3D空間など、新しい形で表現する。</li>
                    <li style={{ marginBottom: "8px" }}><strong>共有する</strong>：発信を通して、人と人との会話を生み出す。</li>
                </ul>

                <hr />

                <p>
                    <strong>気づきを見つけ、形にして、誰かに届ける。</strong>
                    <br />
                    それが、あすきのの活動です。
                </p>
            </section>

        </div>
    );
}

export default About;