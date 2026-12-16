const assetPathPrefix = "https://www.figma.com/api/mcp/asset/228d9485-e208-4a5e-a730-fb9ba27f76da";
const imgImage29 = `${assetPathPrefix}/6fd4b2cc357f9214.png`;
const imgReportToday = `${assetPathPrefix}/report_today.png`;
const imgImage30 = `${assetPathPrefix}/0c7a90863da34526.png`;

// LP-11 수정안(2342:1760). 카드 3의 작은 리포트 화면(2342:2760)은 PAR-11 리포트 화면을 축소해 자른 것이라
// 노드를 그대로 옮기지 않고 3배 내보내기 그림(report_today)으로 쓴다. 파란 띠(2333:6092)는 무대 폭 1920에 맞췄다.
// 카드 1의 대화 그림(image 30, 2333:6116)은 시안에서 섹션 밖 "01 · 랜딩 페이지"에 붙어 카드 위에 겹쳐 있다. 카드 안 좌표(23.79, 82.1)로 옮겨 넣었다. 시안의 오른쪽 자르기(102.69%)는 그림 파일에 미리 반영했다.
export default function Lp11() {
  return (
    <div className="bg-[var(--base\/white,white)] relative size-full" data-node-id="2342:1760" data-name="LP-11 · 보호자 리포트 소개 · 수정안">
      <div className="absolute bg-[var(--skyblue\/500,#5eb6f6)] h-[824.913px] left-0 top-[350.74px] w-[1920px]" data-node-id="2333:6092" />
      <div className="-translate-x-1/2 absolute bg-[var(--sky-blue\/500,#5eb6f6)] content-stretch flex items-start left-[calc(50%-0.3px)] pb-[9.6px] pt-[10.8px] px-[21.6px] rounded-[1198.8px] top-[115.2px]" data-node-id="2342:1762" data-name="Chip">
        <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[28.8px] not-italic relative shrink-0 text-[18px] text-[color:var(--base\/white,white)] text-center tracking-[-0.18px] whitespace-nowrap" data-node-id="I2342:1762;2:120">
          아이와 함께하는 리포트
        </p>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:ExtraBold'] leading-[0] left-[calc(50%+0.8px)] not-italic text-[0px] text-black text-center top-[181.2px] tracking-[-0.54px] whitespace-nowrap" data-node-id="2342:1764">
        <span className="leading-[66px] text-[54px] text-[color:var(--neutral\/900,#27222d)]">{`우리 아이의 독서활동을 `}</span>
        <span className="leading-[66px] text-[54px] text-[color:var(--sky-blue\/500,#5eb6f6)]">리포트</span>
        <span className="leading-[66px] text-[54px] text-[color:var(--neutral\/900,#27222d)]">로 확인해요</span>
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:Bold'] leading-[1.75] left-[960.4px] not-italic text-[24px] text-[color:var(--neutral\/700,#5a5062)] text-center top-[278.4px] tracking-[-0.24px] whitespace-nowrap" data-node-id="2342:1766">
        아이가 무엇을 궁금해하고 어떤 생각을 했는지 짧게 살펴보세요.
      </p>
      <div className="absolute content-stretch flex gap-[36px] items-start left-[144px] top-[424px]" data-node-id="2342:2754" data-name="리포트 카드 3종">
        <div className="bg-[var(--base\/white,white)] h-[488px] overflow-clip relative rounded-[36px] shadow-[0px_10.228px_34.52px_0px_#0000001a] shrink-0 w-[520px]" data-node-id="2342:2755" data-name="카드 · 대화 보기">
          <div className="absolute contents left-[160.74px] top-[24px]" data-node-id="2342:2094">
            <div className="absolute bg-[var(--skyblue\/500,#5eb6f6)] h-[48.929px] left-[160.74px] rounded-[20px] top-[24px] w-[198.516px]" data-node-id="2342:2095" />
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:Bold'] leading-[29px] left-[260.17px] not-italic text-[24px] text-[color:var(--base\/white,white)] text-center top-[34.06px] tracking-[-0.24px] whitespace-nowrap" data-node-id="2342:2096">
              대화 보기
            </p>
          </div>
          <div className="absolute h-[296.514px] left-[23.79px] top-[82.1px] w-[476.722px]" data-node-id="2333:6116" data-name="image 30">
            <div className="absolute inset-0 overflow-clip">
              <img alt="리포트의 아이의 독서 여정 대화 화면" className="absolute h-full left-0 max-w-none top-0 w-full" src={imgImage30} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute bottom-[32px] content-stretch flex flex-col gap-[6px] items-start left-[28px] not-italic overflow-clip" data-node-id="2344:767" data-name="카드 설명">
            <p className="font-['NanumSquareRound:Bold'] leading-[34px] relative shrink-0 text-[24px] text-[color:var(--neutral\/900,#27222d)] w-[464px]" data-node-id="2344:768">
              아이의 말을 그대로 만나요
            </p>
            <p className="font-['NanumSquareRound:Regular'] leading-[28px] relative shrink-0 text-[18px] text-[color:var(--neutral\/700,#5a5062)] w-[464px]" data-node-id="2344:769">
              읽기 전부터 읽은 후까지, 나눈 대화를 볼 수 있어요.
            </p>
          </div>
        </div>
        <div className="bg-[var(--base\/white,white)] h-[488px] overflow-clip relative rounded-[36px] shadow-[0px_10.228px_34.52px_0px_#0000001a] shrink-0 w-[520px]" data-node-id="2342:2757" data-name="카드 · 아이의 생각">
          <div className="absolute contents left-[160.74px] top-[24px]" data-node-id="2342:2422">
            <div className="absolute bg-[var(--skyblue\/500,#5eb6f6)] h-[48.929px] left-[160.74px] rounded-[20px] top-[24px] w-[198.516px]" data-node-id="2342:2423" />
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:Bold'] leading-[29px] left-[260.17px] not-italic text-[24px] text-[color:var(--base\/white,white)] text-center top-[34.06px] tracking-[-0.24px] whitespace-nowrap" data-node-id="2342:2424">
              아이의 생각
            </p>
          </div>
          <div className="absolute h-[255.249px] left-[13.73px] top-[104px] w-[492.55px]" data-node-id="2333:6103" data-name="image 29">
            <div className="absolute inset-0 overflow-clip">
              <img alt="리포트의 큐돌이가 발견한 아이의 생각 화면" className="absolute h-[102.55%] left-0 max-w-none top-[-2.55%] w-full" src={imgImage29} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute bottom-[32px] content-stretch flex flex-col gap-[6px] items-start left-[28px] not-italic overflow-clip" data-node-id="2344:770" data-name="카드 설명">
            <p className="font-['NanumSquareRound:Bold'] leading-[34px] relative shrink-0 text-[24px] text-[color:var(--neutral\/900,#27222d)] w-[464px]" data-node-id="2344:771">
              말 속에 담긴 생각을 발견해요
            </p>
            <p className="font-['NanumSquareRound:Regular'] leading-[28px] relative shrink-0 text-[18px] text-[color:var(--neutral\/700,#5a5062)] w-[464px]" data-node-id="2344:772">
              아이가 한 말을 근거로, 관심사와 생각을 정리해 드려요.
            </p>
          </div>
        </div>
        <div className="bg-[var(--base\/white,white)] h-[488px] overflow-clip relative rounded-[36px] shadow-[0px_10.228px_34.52px_0px_#0000001a] shrink-0 w-[520px]" data-node-id="2342:2759" data-name="카드 · 오늘의 질문">
          <div className="absolute contents left-[160.74px] top-[24px]" data-node-id="2342:2750">
            <div className="absolute bg-[var(--skyblue\/500,#5eb6f6)] h-[48.929px] left-[160.74px] rounded-[20px] top-[24px] w-[198.516px]" data-node-id="2342:2751" />
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:Bold'] leading-[29px] left-[260.17px] not-italic text-[24px] text-[color:var(--base\/white,white)] text-center top-[34.06px] tracking-[-0.24px] whitespace-nowrap" data-node-id="2342:2752">
              오늘의 질문
            </p>
          </div>
          <div className="absolute h-[187px] left-[24px] overflow-clip top-[136.96px] w-[472px]" data-node-id="2342:2760" data-name="리포트 화면">
            <img alt="리포트의 오늘 아이와 나눠볼 이야기 화면" className="absolute block inset-0 max-w-none size-full" src={imgReportToday} />
          </div>
          <div className="[word-break:break-word] absolute bottom-[32px] content-stretch flex flex-col gap-[6px] items-start left-[28px] not-italic overflow-clip" data-node-id="2344:773" data-name="카드 설명">
            <p className="font-['NanumSquareRound:Bold'] leading-[34px] relative shrink-0 text-[24px] text-[color:var(--neutral\/900,#27222d)] w-[464px]" data-node-id="2344:774">
              오늘의 대화로 이어 가요
            </p>
            <p className="font-['NanumSquareRound:Regular'] leading-[28px] relative shrink-0 text-[18px] text-[color:var(--neutral\/700,#5a5062)] w-[464px]" data-node-id="2344:775">
              아이와 나눌 질문과 함께할 놀이를 알려 드려요.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
