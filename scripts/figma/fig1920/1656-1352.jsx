const assetPathPrefix = "https://www.figma.com/api/mcp/asset/7b41ca4c-05d9-4191-a29d-753a84528c72";
const imgLavenderMascotWavingWithGlasses1 = `${assetPathPrefix}/79383.png`;

export default function Lp() {
  return (
    <div className="bg-[var(--purple\/500,#7550d3)] relative size-full" data-node-id="1656:1352" data-name="LP-13 · 무료 체험 안내">
      <div className="absolute content-stretch flex h-[342px] items-center justify-between left-[195.77px] right-[284.23px] top-[362.02px]" data-node-id="1656:1353" data-name="Row">
        <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-node-id="1656:1354" data-name="Frame">
          <p className="[word-break:break-word] font-['NanumSquareRound:ExtraBold'] leading-[63.556px] not-italic relative shrink-0 text-[52px] text-[color:var(--base\/white,white)] tracking-[-1%] whitespace-nowrap" data-node-id="1656:1355">
            우리 아이는 동화 속에서
            <br aria-hidden />
            어떤 생각을 펼칠까요?
          </p>
          <div className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[0] not-italic relative shrink-0 text-[24px] text-[color:var(--base\/white,white)] whitespace-nowrap" data-node-id="1656:1356">
            <p className="leading-[34px] mb-0 whitespace-pre">{`앱 설치나 회원가입 없이, `}</p>
            <p className="leading-[34px] whitespace-pre">아이가 직접 질문하고 대화하는 동화를 만나보세요.</p>
          </div>
          <div className="h-[9.6px] relative shrink-0 w-[12px]" data-node-id="1656:1357" data-name="spacer" />
          <div className="border-[length:var(--qs-border-default,1px)] border-[var(--base\/white,white)] border-solid content-stretch flex items-center justify-center px-[36px] relative rounded-[var(--qs-radius-full,999px)] shrink-0" data-node-id="1656:1358" data-name="Button/Soft Primary">
            <div className="[word-break:break-word] flex flex-col font-['NanumSquareRound:ExtraBold'] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-[color:var(--base\/white,white)] text-center whitespace-nowrap" data-node-id="I1656:1358;9:413">
              <p className="leading-[30px]">무료로 체험하기 →</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[528px] left-[1218px] top-[273.6px] w-[426px]" data-node-id="1656:1359" data-name="큐돌이 · 3D 정면 / original crop" />
      <div className="absolute flex h-[604.47px] items-center justify-center left-[1066.77px] top-[235.37px] w-[661.438px]" data-node-id="1656:1360">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[604.47px] relative w-[661.438px]" data-name="Lavender Mascot Waving with Glasses 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLavenderMascotWavingWithGlasses1} />
          </div>
        </div>
      </div>
    </div>
  );
}