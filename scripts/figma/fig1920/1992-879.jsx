const assetPathPrefix = "https://www.figma.com/api/mcp/asset/8adfe5a6-3971-4536-99c0-b70d1fb91b34";
const imgQStoryOriginalVectorWordmark = `${assetPathPrefix}/b25fb.svg`;

export default function GnbPc() {
  return (
    <div className="bg-[var(--base\/white,white)] relative size-full" data-node-id="1992:879" data-name="GNB · PC 현재 (수정)">
      <div className="absolute inset-[21.18%_85.19%_21.18%_7.5%]" data-node-id="1992:880" data-name="Q-story · original vector wordmark">
        <div className="absolute inset-[0_-2.12%_-12.29%_-2.12%]">
          <img alt="" className="block max-w-none size-full" src={imgQStoryOriginalVectorWordmark} />
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex font-['NanumSquareRound:Regular'] gap-[53px] items-center justify-center leading-[34px] left-[675px] not-italic text-[22px] text-[color:var(--neutral\/700,#5a5062)] top-[25px] whitespace-nowrap" data-node-id="1992:892" data-name="Menu">
        <p className="relative shrink-0" data-node-id="1992:893">
          Q-story 소개
        </p>
        <p className="relative shrink-0" data-node-id="1992:894">
          이용방법
        </p>
        <p className="relative shrink-0" data-node-id="1992:895">
          자주묻는 질문
        </p>
        <p className="relative shrink-0" data-node-id="1992:896">
          함께하기
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[24px] items-center left-[1358px] top-[17.5px]" data-node-id="1992:897" data-name="Actions">
        <a className="[word-break:break-word] block cursor-pointer font-['NanumSquareRound:Bold'] leading-[0] not-italic relative shrink-0 text-[20px] text-[color:var(--neutral\/700,#5a5062)] whitespace-nowrap" data-node-id="1992:898">
          <p className="leading-[30px]">로그인/회원가입</p>
        </a>
        <div className="bg-[var(--purple\/500,#7550d3)] content-stretch flex items-center justify-center px-[22px] py-[4px] relative rounded-[1198.8px] shrink-0" data-node-id="1992:899" data-name="Button · 무료 체험하기 →">
          <div className="[word-break:break-word] flex flex-col font-['NanumSquareRound:Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[22px] text-[color:var(--base\/white,white)] text-center whitespace-nowrap" data-node-id="1992:900">
            <p className="leading-[32px]">무료 체험하기 →</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[4px] items-start px-[8px] py-[16px] relative shrink-0" data-node-id="1992:901" data-name="Hamburger">
          <div className="bg-[var(--purple\/500,#7550d3)] h-[3px] relative rounded-[4px] shrink-0 w-[24px]" data-node-id="1992:902" data-name="Rectangle" />
          <div className="bg-[var(--purple\/500,#7550d3)] h-[3px] relative rounded-[4px] shrink-0 w-[24px]" data-node-id="1992:903" data-name="Rectangle" />
          <div className="bg-[var(--purple\/500,#7550d3)] h-[3px] relative rounded-[4px] shrink-0 w-[24px]" data-node-id="1992:904" data-name="Rectangle" />
        </div>
      </div>
    </div>
  );
}
