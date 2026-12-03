const invitationPath = "/100days/";

export default function HomePage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${invitationPath}`} />
      <script dangerouslySetInnerHTML={{ __html: `window.location.replace(${JSON.stringify(invitationPath)});` }} />
      <p><a href={invitationPath}>시아의 백일 초대장 열기</a></p>
    </>
  );
}
