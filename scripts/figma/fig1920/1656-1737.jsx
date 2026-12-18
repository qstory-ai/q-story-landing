const assetPathPrefix = "https://www.figma.com/api/mcp/asset/b653b6ec-ef9d-459f-8ff3-367db15063c3";
const imgQStoryOriginalVectorWordmark = `${assetPathPrefix}/1a047.svg`;

export default function GnbPc() {
  return (
    <div className="bg-[var(--base\/white,white)] relative size-full" data-node-id="1656:1737" data-name="GNB · PC 현재 (수정)">
      <div className="absolute inset-[21.18%_85.19%_21.18%_7.5%]" data-node-id="1656:1738" data-name="Q-story · original vector wordmark">
        <div className="absolute inset-[0_-2.12%_-12.29%_-2.12%]">
          <img alt="" className="block max-w-none size-full" src={imgQStoryOriginalVectorWordmark} />
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex font-['NanumSquareRound:Regular'] gap-[53px] items-center justify-center leading-[32px] left-[675px] not-italic text-[22px] text-[color:var(--neutral\/700,#5a5062)] top-[25px] whitespace-nowrap" data-node-id="1656:1750" data-name="Menu">
        <p className="relative shrink-0" data-node-id="1656:1751">
          Q-story 소개
        </p>
        <p className="relative shrink-0" data-node-id="1656:1752">
          이용방법
        </p>
        <p className="relative shrink-0" data-node-id="1656:1753">
          자주묻는 질문
        </p>
        <p className="relative shrink-0" data-node-id="1656:1754">
          함께하기
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[24px] items-center left-[1358px] top-[17.5px]" data-node-id="1656:1755" data-name="Actions">
        <a className="[word-break:break-word] block cursor-pointer font-['NanumSquareRound:Bold'] leading-[0] not-italic relative shrink-0 text-[20px] text-[color:var(--neutral\/700,#5a5062)] whitespace-nowrap" data-node-id="1656:1756">
          <p className="leading-[30px]">로그인/회원가입</p>
        </a>
        <div className="bg-[var(--purple\/500,#7550d3)] content-stretch flex items-center justify-center px-[22px] py-[4px] relative rounded-[var(--qs-radius-full,999px)] shrink-0" data-node-id="1656:1757" data-name="Button · 무료 체험하기 →">
          <div className="[word-break:break-word] flex flex-col font-['NanumSquareRound:Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[color:var(--base\/white,white)] text-center whitespace-nowrap" data-node-id="I1656:1757;9:413">
            <p className="leading-[32px]">무료 체험하기 →</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[4px] items-start px-[8px] py-[16px] relative shrink-0" data-node-id="1656:1758" data-name="Hamburger">
          <div className="bg-[var(--purple\/500,#7550d3)] h-[3px] relative rounded-[var(--qs-radius-full,999px)] shrink-0 w-[24px]" data-node-id="1656:1759" data-name="Rectangle" />
          <div className="bg-[var(--purple\/500,#7550d3)] h-[3px] relative rounded-[var(--qs-radius-full,999px)] shrink-0 w-[24px]" data-node-id="1656:1760" data-name="Rectangle" />
          <div className="bg-[var(--purple\/500,#7550d3)] h-[3px] relative rounded-[var(--qs-radius-full,999px)] shrink-0 w-[24px]" data-node-id="1656:1761" data-name="Rectangle" />
        </div>
      </div>
    </div>
  );
}