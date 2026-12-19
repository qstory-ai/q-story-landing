const assetPathPrefix = "https://www.figma.com/api/mcp/asset/69173596-5be1-419b-98e2-92096dcfb950";
const img1 = `${assetPathPrefix}/8b0a6181d6ee1e4e.png`;
const img = `${assetPathPrefix}/bc2b358bd2d6fc0a.svg`;
const img2 = `${assetPathPrefix}/90cccb2f489081cb.svg`;
const img3 = `${assetPathPrefix}/4158e96db5b0eb56.svg`;

// LP-11 보호자 리포트 소개(2461:865, 12-19). 예전 수정안(2342:1760)은 카드 속 리포트 화면을 그림으로 넣었는데
// 이번 시안은 세 카드 모두 리포트 화면을 노드로 그렸다. 그래서 그림 대신 노드를 그대로 옮긴다.
// 파란 띠(2461:867)는 시안 폭이 2121이라 무대 폭 1920에 맞췄다. 숨김 노드(image 29·30, 3D 옆면, 더 보기 버튼 등)는 뺐다.
export default function Lp11() {
  return (
    <div className="bg-[var(--base\/white,white)] relative size-full" data-node-id="2461:865" data-name="LP-11 · 보호자 리포트 소개">
      <div className="absolute bg-[var(--skyblue\/500,#5eb6f6)] h-[740.933px] left-0 top-[339.07px] w-[1920px]" data-node-id="2461:867" />
      <div className="-translate-x-1/2 absolute bg-[var(--sky-blue\/500,#5eb6f6)] content-stretch flex items-start left-1/2 pb-[10px] pt-[11px] px-[22px] rounded-[var(--qs-radius-full,999px)] top-[115.2px]" data-node-id="2461:868" data-name="Chip">
        <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[26px] not-italic relative shrink-0 text-[17px] text-[color:var(--base\/white,white)] text-center whitespace-nowrap" data-node-id="I2461:868;2:120">
          아이와 함께하는 리포트
        </p>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:ExtraBold'] leading-[0] left-[calc(50%+0.8px)] not-italic text-[0px] text-black text-center top-[181.2px] tracking-[-1%] whitespace-nowrap" data-node-id="2461:870">
        <span className="leading-[63.556px] text-[52px] text-[color:var(--neutral\/900,#27222d)]">{`우리 아이의 독서활동을 `}</span>
        <span className="leading-[63.556px] text-[52px] text-[color:var(--sky-blue\/500,#5eb6f6)]">리포트</span>
        <span className="leading-[63.556px] text-[52px] text-[color:var(--neutral\/900,#27222d)]">로 확인해요</span>
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:Bold'] leading-[34px] left-[960.4px] not-italic text-[24px] text-[color:var(--neutral\/700,#5a5062)] text-center top-[278.4px] whitespace-nowrap" data-node-id="2461:872">
        아이가 무엇을 궁금해하고 어떤 생각을 했는지 짧게 살펴보세요.
      </p>
      <div className="absolute content-stretch flex gap-[36px] items-start left-[144px] top-[396px]" data-node-id="2461:875" data-name="리포트 카드 3종">
        <div className="bg-[var(--base\/white,white)] h-[576px] overflow-clip relative rounded-[var(--qs-theme-radius-card,32px)] shadow-[0px_4px_16px_0px_#2e14730f] shrink-0 w-[520px]" data-node-id="2461:876" data-name="카드 · 대화 보기">
          <div className="absolute contents left-[160.74px] top-[24px]" data-node-id="2461:877">
            <div className="absolute bg-[var(--skyblue\/700,#2f7cb0)] h-[48.929px] left-[160.74px] rounded-[var(--qs-radius-16,16px)] top-[24px] w-[198.516px]" data-node-id="2461:878" />
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:Bold'] leading-[34px] left-[260.17px] not-italic text-[24px] text-[color:var(--base\/white,white)] text-center top-[34.06px] whitespace-nowrap" data-node-id="2461:879">
              대화 보기
            </p>
          </div>
          <div className="[word-break:break-word] absolute bottom-[32.06px] content-stretch flex flex-col gap-[6px] items-start left-[28px] not-italic overflow-clip" data-node-id="2461:880" data-name="카드 설명">
            <p className="font-['NanumSquareRound:Bold'] leading-[34px] relative shrink-0 text-[24px] text-[color:var(--neutral\/900,#27222d)] w-[464px]" data-node-id="2461:881">
              아이의 말을 그대로 만나요
            </p>
            <p className="font-['NanumSquareRound:Regular'] leading-[26px] relative shrink-0 text-[17px] text-[color:var(--neutral\/700,#5a5062)] w-[438.222px]" data-node-id="2461:882">
              읽기 전부터 읽은 후까지, 나눈 대화를 볼 수 있어요.
            </p>
          </div>
          <div className="absolute h-[354px] left-[24px] overflow-clip top-[105px] w-[472px]" data-node-id="2469:867" data-name="리포트 화면">
            <div className="absolute bg-[var(--base\/white,white)] border-2 border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex flex-col gap-[10.151px] h-[354px] items-start left-[-0.5px] overflow-clip px-[16.61px] py-[15.687px] rounded-[24px] top-0 w-[472px]" data-node-id="2469:868" data-name="02 · 아이의 독서 여정">
              <div className="content-stretch flex gap-[7.382px] items-center overflow-clip relative shrink-0 w-full" data-node-id="2469:869" data-name="섹션 제목">
                <div className="bg-[var(--neutral\/800,#3f3846)] content-stretch flex items-center justify-center overflow-clip relative rounded-[7.382px] shrink-0 size-[19.932px]" data-node-id="2469:870" data-name="번호">
                  <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[11.996px] not-italic relative shrink-0 text-[7.844px] text-[color:var(--neutral\/50,#faf8fc)] whitespace-nowrap" data-node-id="2469:871">
                    02
                  </p>
                </div>
                <p className="[word-break:break-word] font-['NanumSquareRound:ExtraBold'] leading-[16.61px] not-italic relative shrink-0 text-[11.996px] text-[color:var(--neutral\/900,#27222d)] whitespace-nowrap" data-node-id="2469:872">
                  아이의 독서 여정
                </p>
                <div className="flex-[1_0_0] h-[0.554px] min-w-px relative" data-node-id="2469:873" data-name="간격" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="2469:874" data-name="타임라인">
                <div className="content-stretch flex gap-[8.305px] items-start overflow-clip relative shrink-0 w-full" data-node-id="2469:875" data-name="여정 · 읽기 전">
                  <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0 w-[8.859px]" data-node-id="2469:876" data-name="타임라인 축">
                    <div className="relative shrink-0 size-[8.859px]" data-node-id="2469:877" data-name="점">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
                    </div>
                    <div className="bg-[var(--neutral\/200,#e8e2ee)] flex-[1_0_0] min-h-px relative w-[1.107px]" data-node-id="2469:878" data-name="선" />
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['NanumSquareRound:Bold'] gap-[1.846px] items-start not-italic overflow-clip relative shrink-0 w-[83.05px]" data-node-id="2469:879" data-name="단계">
                    <p className="leading-[11.996px] relative shrink-0 text-[7.844px] text-[color:var(--skyblue\/500,#5eb6f6)] whitespace-nowrap" data-node-id="2469:880">
                      읽기 전
                    </p>
                    <p className="leading-[13.842px] min-w-full relative shrink-0 text-[9.228px] text-[color:var(--neutral\/900,#27222d)] w-[min-content]" data-node-id="2469:881">
                      표지 살펴보기
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.691px] items-start min-w-px overflow-clip pb-[8.305px] relative" data-node-id="2469:882" data-name="기록">
                    <div className="bg-[var(--base\/white,white)] border-[0.923px] border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[11.073px] shrink-0 w-full" data-node-id="2469:883" data-name="대화 기록">
                      <div className="content-stretch flex gap-[4.614px] items-start overflow-clip pb-[2.768px] pt-[9.228px] px-[11.073px] relative shrink-0 w-full" data-node-id="2469:884" data-name="큐돌이">
                        <div className="bg-[var(--purple\/50,#f5f1fd)] border-[0.461px] border-[var(--purple\/200,#d5c5f5)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[460.927px] shrink-0 size-[16.61px]" data-node-id="2469:885" data-name="아바타 · 큐돌이">
                          <div className="relative shrink-0 size-[18.271px]" data-node-id="2469:886" data-name="큐돌이">
                            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img1} />
                          </div>
                        </div>
                        <div className="bg-[var(--base\/white,white)] border-[0.461px] border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex h-[23.992px] items-start overflow-clip px-[8.305px] py-[5.537px] relative rounded-bl-[11.073px] rounded-br-[11.073px] rounded-tl-[3.691px] rounded-tr-[11.073px] shrink-0" data-node-id="2469:887" data-name="말풍선 · 큐돌이">
                          <p className="[word-break:break-word] font-['NanumSquareRound:Regular'] leading-[11.996px] not-italic relative shrink-0 text-[7.844px] text-[color:var(--neutral\/700,#5a5062)] w-[101.505px]" data-node-id="2469:888">
                            표지를 보니 어떤 생각이 들어?
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start justify-end overflow-clip pb-[9.228px] pt-[2.768px] px-[11.073px] relative shrink-0 w-full" data-node-id="2469:889" data-name="아이">
                        <div className="bg-[var(--skyblue\/300,#97d2fd)] content-stretch flex h-[23.069px] items-start overflow-clip px-[8.305px] py-[5.537px] relative rounded-bl-[11.073px] rounded-br-[11.073px] rounded-tl-[11.073px] rounded-tr-[3.691px] shrink-0" data-node-id="2469:890" data-name="말풍선 · 아이">
                          <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[11.996px] not-italic relative shrink-0 text-[7.844px] text-[color:var(--neutral\/900,#27222d)] w-[129.189px]" data-node-id="2469:891">
                            “아이가 왜 바다에서 헤엄치고 있을까?”
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[8.305px] items-start overflow-clip relative shrink-0 w-full" data-node-id="2469:899" data-name="여정 · 읽는 중">
                  <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0 w-[8.859px]" data-node-id="2469:900" data-name="타임라인 축">
                    <div className="relative shrink-0 size-[8.859px]" data-node-id="2469:901" data-name="점">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={img2} />
                    </div>
                    <div className="bg-[var(--neutral\/200,#e8e2ee)] flex-[1_0_0] min-h-px relative w-[1.107px]" data-node-id="2469:902" data-name="선" />
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['NanumSquareRound:Bold'] gap-[1.846px] items-start not-italic overflow-clip relative shrink-0 w-[83.05px]" data-node-id="2469:903" data-name="단계">
                    <p className="leading-[11.996px] relative shrink-0 text-[7.844px] text-[color:var(--pink\/500,#ff6685)] whitespace-nowrap" data-node-id="2469:904">
                      읽는 중
                    </p>
                    <p className="leading-[13.842px] min-w-full relative shrink-0 text-[9.228px] text-[color:var(--neutral\/900,#27222d)] w-[min-content]" data-node-id="2469:905">
                      종이배를 만났어요
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.691px] items-start min-w-px overflow-clip pb-[8.305px] relative" data-node-id="2469:906" data-name="기록">
                    <div className="bg-[var(--base\/white,white)] border-[0.461px] border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[11.073px] shrink-0 w-full" data-node-id="2469:907" data-name="대화 기록">
                      <div className="content-stretch flex items-start justify-end overflow-clip pb-[2.768px] pt-[9.228px] px-[11.073px] relative shrink-0 w-full" data-node-id="2469:908" data-name="아이">
                        <div className="bg-[var(--pink\/300,#ff9cb2)] content-stretch flex h-[23.069px] items-start overflow-clip px-[8.305px] py-[5.537px] relative rounded-bl-[11.073px] rounded-br-[11.073px] rounded-tl-[11.073px] rounded-tr-[3.691px] shrink-0" data-node-id="2469:909" data-name="말풍선 · 아이">
                          <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[11.996px] not-italic relative shrink-0 text-[7.844px] text-[color:var(--neutral\/900,#27222d)] w-[69.67px]" data-node-id="2469:910">
                            “저 긴 기둥은 뭐야?”
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[4.614px] items-start overflow-clip px-[11.073px] py-[2.768px] relative shrink-0 w-full" data-node-id="2469:911" data-name="큐돌이">
                        <div className="bg-[var(--purple\/50,#f5f1fd)] border-[0.461px] border-[var(--purple\/200,#d5c5f5)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[460.927px] shrink-0 size-[16.61px]" data-node-id="2469:912" data-name="아바타 · 큐돌이">
                          <div className="relative shrink-0 size-[18.271px]" data-node-id="2469:913" data-name="큐돌이">
                            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img1} />
                          </div>
                        </div>
                        <div className="bg-[var(--base\/white,white)] border-[0.461px] border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex h-[23.992px] items-start overflow-clip px-[8.305px] py-[5.537px] relative rounded-bl-[11.073px] rounded-br-[11.073px] rounded-tl-[3.691px] rounded-tr-[11.073px] shrink-0" data-node-id="2469:914" data-name="말풍선 · 큐돌이">
                          <p className="[word-break:break-word] font-['NanumSquareRound:Regular'] leading-[11.996px] not-italic relative shrink-0 text-[7.844px] text-[color:var(--neutral\/700,#5a5062)] w-[75.206px]" data-node-id="2469:915">
                            종이배에 세운 돛대야!
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[4.614px] items-start overflow-clip px-[11.073px] py-[2.768px] relative shrink-0 w-full" data-node-id="2469:916" data-name="큐돌이">
                        <div className="bg-[var(--purple\/50,#f5f1fd)] border-[0.461px] border-[var(--purple\/200,#d5c5f5)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[460.927px] shrink-0 size-[16.61px]" data-node-id="2469:917" data-name="아바타 · 큐돌이">
                          <div className="relative shrink-0 size-[18.271px]" data-node-id="2469:918" data-name="큐돌이">
                            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img1} />
                          </div>
                        </div>
                        <div className="bg-[var(--base\/white,white)] border-[0.461px] border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex h-[23.992px] items-start overflow-clip px-[8.305px] py-[5.537px] relative rounded-bl-[11.073px] rounded-br-[11.073px] rounded-tl-[3.691px] rounded-tr-[11.073px] shrink-0" data-node-id="2469:919" data-name="말풍선 · 큐돌이">
                          <p className="[word-break:break-word] font-['NanumSquareRound:Regular'] leading-[11.996px] not-italic relative shrink-0 text-[7.844px] text-[color:var(--neutral\/700,#5a5062)] w-[136.571px]" data-node-id="2469:920">
                            너도 더 놀고 싶어서 자기 싫었던 적 있어?
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start justify-end overflow-clip pb-[9.228px] pt-[2.768px] px-[11.073px] relative shrink-0 w-full" data-node-id="2469:921" data-name="아이">
                        <div className="bg-[var(--pink\/300,#ff9cb2)] content-stretch flex h-[23.069px] items-start overflow-clip px-[8.305px] py-[5.537px] relative rounded-bl-[11.073px] rounded-br-[11.073px] rounded-tl-[11.073px] rounded-tr-[3.691px] shrink-0" data-node-id="2469:922" data-name="말풍선 · 아이">
                          <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[11.996px] not-italic relative shrink-0 text-[7.844px] text-[color:var(--neutral\/900,#27222d)] w-[150.413px]" data-node-id="2469:923">
                            “나도 더 놀고 싶어서 잠들기 싫었던 적 있어.”
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[8.305px] items-start overflow-clip relative shrink-0 w-full" data-node-id="2469:931" data-name="여정 · 읽은 후">
                  <div className="content-stretch flex flex-col items-center overflow-clip relative self-stretch shrink-0 w-[8.859px]" data-node-id="2469:932" data-name="타임라인 축">
                    <div className="relative shrink-0 size-[8.859px]" data-node-id="2469:933" data-name="점">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={img3} />
                    </div>
                    <div className="bg-[var(--base\/white,white)] flex-[1_0_0] min-h-px relative w-[1.107px]" data-node-id="2469:934" data-name="선" />
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['NanumSquareRound:Bold'] gap-[1.846px] items-start not-italic overflow-clip relative shrink-0 w-[83.05px]" data-node-id="2469:935" data-name="단계">
                    <p className="leading-[11.996px] relative shrink-0 text-[7.844px] text-[color:var(--orange\/500,#fd7b26)] whitespace-nowrap" data-node-id="2469:936">
                      읽은 후
                    </p>
                    <p className="leading-[13.842px] min-w-full relative shrink-0 text-[9.228px] text-[color:var(--neutral\/900,#27222d)] w-[min-content]" data-node-id="2469:937">
                      나만의 로봇 만들기
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3.691px] items-start min-w-px overflow-clip relative" data-node-id="2469:938" data-name="기록">
                    <div className="bg-[var(--base\/white,white)] border-[0.923px] border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[11.073px] shrink-0 w-full" data-node-id="2469:939" data-name="대화 기록">
                      <div className="content-stretch flex items-start justify-end overflow-clip pb-[2.768px] pt-[9.228px] px-[11.073px] relative shrink-0 w-full" data-node-id="2469:940" data-name="아이">
                        <div className="bg-[var(--orange\/300,#ffa66b)] content-stretch flex h-[23.069px] items-start overflow-clip px-[8.305px] py-[5.537px] relative rounded-bl-[11.073px] rounded-br-[11.073px] rounded-tl-[11.073px] rounded-tr-[3.691px] shrink-0" data-node-id="2469:941" data-name="말풍선 · 아이">
                          <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[11.996px] not-italic relative shrink-0 text-[7.844px] text-[color:var(--neutral\/900,#27222d)] w-[119.5px]" data-node-id="2469:942">
                            “밤에 불을 켜 주고 옆을 지켜 줘요.”
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start justify-end overflow-clip pb-[9.228px] pt-[2.768px] px-[11.073px] relative shrink-0 w-full" data-node-id="2469:943" data-name="아이">
                        <div className="bg-[var(--orange\/300,#ffa66b)] content-stretch flex h-[23.069px] items-start overflow-clip px-[8.305px] py-[5.537px] relative rounded-bl-[11.073px] rounded-br-[11.073px] rounded-tl-[11.073px] rounded-tr-[3.691px] shrink-0" data-node-id="2469:944" data-name="말풍선 · 아이">
                          <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[11.996px] not-italic relative shrink-0 text-[7.844px] text-[color:var(--neutral\/900,#27222d)] w-[114.886px]" data-node-id="2469:945">
                            “밤에 혼자 자면 조금 무서우니까.”
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--base\/white,white)] h-[576px] overflow-clip relative rounded-[var(--qs-theme-radius-card,32px)] shadow-[0px_4px_16px_0px_#2e14730f] shrink-0 w-[520px]" data-node-id="2461:884" data-name="카드 · 아이의 생각">
          <div className="absolute contents left-[160.74px] top-[24px]" data-node-id="2461:885">
            <div className="absolute bg-[var(--skyblue\/700,#2f7cb0)] h-[48.929px] left-[160.74px] rounded-[var(--qs-radius-16,16px)] top-[24px] w-[198.516px]" data-node-id="2461:886" />
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:Bold'] leading-[34px] left-[260.17px] not-italic text-[24px] text-[color:var(--base\/white,white)] text-center top-[34.06px] whitespace-nowrap" data-node-id="2461:887">
              아이의 생각
            </p>
          </div>
          <div className="[word-break:break-word] absolute bottom-[32.06px] content-stretch flex flex-col gap-[6px] items-start left-[28px] not-italic overflow-clip" data-node-id="2461:889" data-name="카드 설명">
            <p className="font-['NanumSquareRound:Bold'] leading-[34px] relative shrink-0 text-[24px] text-[color:var(--neutral\/900,#27222d)] w-[464px]" data-node-id="2461:890">
              말 속에 담긴 생각을 발견해요
            </p>
            <p className="font-['NanumSquareRound:Regular'] leading-[26px] relative shrink-0 text-[17px] text-[color:var(--neutral\/700,#5a5062)] w-[438.222px]" data-node-id="2461:891">
              아이가 한 말을 바탕으로, 관심사와 생각을 정리해 드려요.
            </p>
          </div>
          <div className="absolute h-[354px] left-[24px] overflow-clip top-[105px] w-[472px]" data-node-id="2463:912" data-name="리포트 화면">
            <div className="absolute bg-[var(--base\/white,white)] border-2 border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex flex-col gap-[25.529px] items-start left-0 overflow-clip pb-[33.497px] pt-[30.452px] px-[33.497px] rounded-[24.361px] top-0 w-[472px]" data-node-id="2465:866" data-name="03 · 큐돌이가 발견한 아이의 생각">
              <div className="content-stretch flex gap-[12.181px] items-center overflow-clip relative shrink-0 w-full" data-node-id="2465:867" data-name="섹션 제목">
                <div className="bg-[var(--neutral\/800,#3f3846)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12.181px] shrink-0 size-[32.888px]" data-node-id="2465:868" data-name="번호">
                  <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[19.794px] not-italic relative shrink-0 text-[12.942px] text-[color:var(--neutral\/50,#faf8fc)] whitespace-nowrap" data-node-id="2465:869">
                    03
                  </p>
                </div>
                <p className="[word-break:break-word] font-['NanumSquareRound:ExtraBold'] leading-[27.406px] not-italic relative shrink-0 text-[19.794px] text-[color:var(--neutral\/900,#27222d)] whitespace-nowrap" data-node-id="2465:870">
                  큐돌이가 발견한 아이의 생각
                </p>
                <div className="flex-[1_0_0] h-[0.914px] min-w-px relative" data-node-id="2465:871" data-name="간격" />
              </div>
              <div className="content-stretch flex gap-[18.271px] items-start overflow-clip relative shrink-0 w-full" data-node-id="2465:872" data-name="관찰 01">
                <div className="bg-[var(--neutral\/800,#3f3846)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12.181px] shrink-0 size-[36.542px]" data-node-id="2465:873" data-name="번호">
                  <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[19.794px] not-italic relative shrink-0 text-[12.942px] text-[color:var(--neutral\/50,#faf8fc)] whitespace-nowrap" data-node-id="2465:874">
                    01
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.497px] items-start min-w-px overflow-clip relative" data-node-id="2465:875" data-name="내용">
                  <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[24.361px] not-italic relative shrink-0 text-[16.748px] text-[color:var(--neutral\/900,#27222d)] w-full" data-node-id="2465:876">
                    이야기 속 물건의 쓰임새가 궁금했어요
                  </p>
                  <div className="bg-[var(--purple\/50,#f5f1fd)] content-stretch flex gap-[12.181px] items-start overflow-clip pb-[5.974px] pt-[12.181px] px-[15.226px] relative rounded-[12.181px] shrink-0 w-full" data-node-id="2465:878" data-name="관찰 근거">
                    <div className="bg-[var(--base\/white,white)] content-stretch flex items-start overflow-clip px-[6.09px] py-[3.045px] relative rounded-[760.529px] shrink-0" data-node-id="2465:879" data-name="근거 · 읽는 중">
                      <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[15.226px] not-italic relative shrink-0 text-[10.658px] text-[color:var(--purple\/600,#6340c0)] whitespace-nowrap" data-node-id="2465:880">
                        근거 · 읽는 중
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="2465:881" data-name="발화">
                      <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[19.794px] not-italic relative shrink-0 text-[12.942px] text-[color:var(--neutral\/900,#27222d)] w-full" data-node-id="2465:882">
                        “저 긴 기둥은 뭐야?”
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[var(--neutral\/200,#e8e2ee)] h-[0.914px] relative shrink-0 w-full" data-node-id="2465:883" data-name="구분선" />
              <div className="content-stretch flex gap-[18.271px] items-start overflow-clip relative shrink-0 w-full" data-node-id="2465:884" data-name="관찰 02">
                <div className="bg-[var(--neutral\/800,#3f3846)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12.181px] shrink-0 size-[36.542px]" data-node-id="2465:885" data-name="번호">
                  <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[19.794px] not-italic relative shrink-0 text-[12.942px] text-[color:var(--neutral\/50,#faf8fc)] whitespace-nowrap" data-node-id="2465:886">
                    02
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.497px] items-start min-w-px overflow-clip relative" data-node-id="2465:887" data-name="내용">
                  <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[24.361px] not-italic relative shrink-0 text-[16.748px] text-[color:var(--neutral\/900,#27222d)] w-full" data-node-id="2465:888">
                    자신의 경험을 새로운 아이디어로 연결했어요
                  </p>
                  <div className="bg-[var(--purple\/50,#f5f1fd)] content-stretch flex gap-[12.181px] items-start overflow-clip pb-[5.974px] pt-[12.181px] px-[15.226px] relative rounded-[12.181px] shrink-0 w-full" data-node-id="2465:890" data-name="관찰 근거">
                    <div className="bg-[var(--base\/white,white)] content-stretch flex items-start overflow-clip px-[6.09px] py-[3.045px] relative rounded-[760.529px] shrink-0" data-node-id="2465:891" data-name="근거 · 읽은 후">
                      <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[15.226px] not-italic relative shrink-0 text-[10.658px] text-[color:var(--purple\/600,#6340c0)] whitespace-nowrap" data-node-id="2465:892">
                        근거 · 읽은 후
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['NanumSquareRound:Bold'] items-start leading-[19.794px] min-w-px not-italic overflow-clip relative text-[12.942px] text-[color:var(--neutral\/900,#27222d)]" data-node-id="2465:893" data-name="발화">
                      <p className="mb-[-3.161px] relative shrink-0 w-full" data-node-id="2465:894">
                        “밤에 불을 켜 주고 옆을 지켜 줘요.”
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="2465:895">
                        “밤에 혼자 자면 조금 무서우니까.”
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--base\/white,white)] h-[576px] overflow-clip relative rounded-[var(--qs-theme-radius-card,32px)] shadow-[0px_4px_16px_0px_#2e14730f] shrink-0 w-[520px]" data-node-id="2461:892" data-name="카드 · 오늘의 질문">
          <div className="absolute contents left-[160.74px] top-[24px]" data-node-id="2461:893">
            <div className="absolute bg-[var(--skyblue\/700,#2f7cb0)] h-[48.929px] left-[160.74px] rounded-[var(--qs-radius-16,16px)] top-[24px] w-[198.516px]" data-node-id="2461:894" />
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['NanumSquareRound:Bold'] leading-[34px] left-[260.17px] not-italic text-[24px] text-[color:var(--base\/white,white)] text-center top-[34.06px] whitespace-nowrap" data-node-id="2461:895">
              오늘의 질문
            </p>
          </div>
          <div className="-translate-x-1/2 absolute bg-[var(--base\/white,white)] border-2 border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex flex-col gap-[25.041px] items-start left-1/2 overflow-clip pb-[26.522px] pt-[24.111px] px-[26.522px] rounded-[18.88px] top-[104px] w-[472px]" data-node-id="2463:889" data-name="04 · 오늘 아이와 나눠볼 이야기">
            <div className="content-stretch flex gap-[9.644px] items-center overflow-clip relative shrink-0 w-full" data-node-id="2463:890" data-name="섹션 제목">
              <div className="bg-[var(--neutral\/800,#3f3846)] content-stretch flex items-center justify-center overflow-clip relative rounded-[12.587px] shrink-0 size-[26.04px]" data-node-id="2463:891" data-name="번호">
                <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[15.672px] not-italic relative shrink-0 text-[10.247px] text-[color:var(--neutral\/50,#faf8fc)] whitespace-nowrap" data-node-id="2463:892">
                  04
                </p>
              </div>
              <p className="[word-break:break-word] font-['NanumSquareRound:ExtraBold'] leading-[21.7px] not-italic relative shrink-0 text-[15.672px] text-[color:var(--neutral\/900,#27222d)] whitespace-nowrap" data-node-id="2463:893">
                오늘 아이와 나눠볼 이야기
              </p>
              <div className="flex-[1_0_0] h-[0.723px] min-w-px relative" data-node-id="2463:894" data-name="간격" />
            </div>
            <div className="content-stretch flex flex-col gap-[9.644px] items-start overflow-clip relative shrink-0 w-full" data-node-id="2463:895" data-name="후속 질문">
              <div className="border-[1.573px] border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex flex-col gap-[4.822px] items-start overflow-clip p-[14.466px] relative rounded-[12.587px] shrink-0 w-full" data-node-id="2463:896" data-name="질문 · 경험 연결">
                <div className="bg-[var(--purple\/50,#f5f1fd)] content-stretch flex items-start overflow-clip px-[4.822px] py-[2.411px] relative rounded-[1571.76px] shrink-0" data-node-id="2463:897" data-name="경험 연결">
                  <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[12.055px] not-italic relative shrink-0 text-[8.439px] text-[color:var(--purple\/600,#6340c0)] whitespace-nowrap" data-node-id="2463:898">
                    경험 연결
                  </p>
                </div>
                <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[19.289px] min-w-full not-italic relative shrink-0 text-[13.261px] text-[color:var(--neutral\/900,#27222d)] w-[min-content]" data-node-id="2463:899">
                  “너는 언제 로봇이 옆에 있어 주면 좋겠어?”
                </p>
              </div>
              <div className="border-[1.573px] border-[var(--neutral\/200,#e8e2ee)] border-solid content-stretch flex flex-col gap-[4.822px] items-start overflow-clip p-[14.466px] relative rounded-[12.587px] shrink-0 w-full" data-node-id="2463:901" data-name="질문 · 상상 확장">
                <div className="bg-[var(--purple\/50,#f5f1fd)] content-stretch flex items-start overflow-clip px-[4.822px] py-[2.411px] relative rounded-[1571.76px] shrink-0" data-node-id="2463:902" data-name="상상 확장">
                  <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[12.055px] not-italic relative shrink-0 text-[8.439px] text-[color:var(--purple\/600,#6340c0)] whitespace-nowrap" data-node-id="2463:903">
                    상상 확장
                  </p>
                </div>
                <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[19.289px] min-w-full not-italic relative shrink-0 text-[13.261px] text-[color:var(--neutral\/900,#27222d)] w-[min-content]" data-node-id="2463:904">
                  “그 로봇에게 다른 기능을 하나 더 준다면?”
                </p>
              </div>
            </div>
            <div className="bg-[var(--yellow\/100,#fff6d2)] content-stretch flex gap-[12.055px] items-center overflow-clip p-[14.466px] relative rounded-[12.587px] shrink-0 w-full" data-node-id="2463:906" data-name="함께하기">
              <div className="bg-[var(--yellow\/500,#ffd447)] content-stretch flex items-start overflow-clip px-[4.822px] py-[2.411px] relative rounded-[1571.76px] shrink-0" data-node-id="2463:907" data-name="함께하기 · 3~5분">
                <p className="[word-break:break-word] font-['NanumSquareRound:Bold'] leading-[12.055px] not-italic relative shrink-0 text-[8.439px] text-[color:var(--base\/white,white)] whitespace-nowrap" data-node-id="2463:908">
                  함께하기 · 3~5분
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2.411px] items-start min-w-px not-italic overflow-clip relative" data-node-id="2463:909" data-name="활동">
                <p className="font-['NanumSquareRound:Bold'] leading-[18.083px] relative shrink-0 text-[12.055px] text-[color:var(--neutral\/900,#27222d)] whitespace-nowrap" data-node-id="2463:910">
                  우리 집 로봇 그려보기
                </p>
                <p className="font-['NanumSquareRound:Regular'] leading-[15.672px] min-w-full relative shrink-0 text-[10.247px] text-[color:var(--neutral\/700,#5a5062)] w-[min-content]" data-node-id="2463:911">
                  아이와 함께 로봇을 그리고, 새로운 기능을 하나 추가해 보세요.
                </p>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] absolute bottom-[32.06px] content-stretch flex flex-col gap-[6px] items-start left-[28px] not-italic overflow-clip" data-node-id="2461:1218" data-name="카드 설명">
            <p className="font-['NanumSquareRound:Bold'] leading-[34px] relative shrink-0 text-[24px] text-[color:var(--neutral\/900,#27222d)] w-[464px]" data-node-id="2461:1219">
              오늘의 대화로 이어 가요
            </p>
            <p className="font-['NanumSquareRound:Regular'] leading-[26px] relative shrink-0 text-[17px] text-[color:var(--neutral\/700,#5a5062)] w-[438.222px]" data-node-id="2461:1220">
              아이와 나눌 질문과 함께할 놀이를 알려 드려요.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
