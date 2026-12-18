import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, AlertCircle, Calculator } from 'lucide-react';

type Verdict = '합격' | '보충 시험' | '불합격';

interface CalculationResult {
  baseScore: number;
  bonusScore: number;
  passingScore: number;
  totalScore: number;
  verdict: Verdict;
  shortfall: number | null;
}

const roundScore = (value: number): number => Math.round(value * 10000) / 10000;

const formatScore = (value: number): string => {
  return Number.isInteger(value) ? String(value) : String(roundScore(value));
};

export default function App() {
  const [baseInput, setBaseInput] = useState('');
  const [bonusInput, setBonusInput] = useState('');
  const [passingInput, setPassingInput] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedBase = baseInput.trim();
    const trimmedBonus = bonusInput.trim();
    const trimmedPassing = passingInput.trim();

    if (trimmedBase === '' || trimmedBonus === '' || trimmedPassing === '') {
      setErrorMessage('값을 확인해 주세요');
      setResult(null);
      return;
    }

    const baseScore = Number(trimmedBase);
    const bonusScore = Number(trimmedBonus);
    const passingScore = Number(trimmedPassing);

    if (
      !Number.isFinite(baseScore) ||
      !Number.isFinite(bonusScore) ||
      !Number.isFinite(passingScore) ||
      baseScore < 0 ||
      bonusScore < 0 ||
      passingScore < 0
    ) {
      setErrorMessage('값을 확인해 주세요');
      setResult(null);
      return;
    }

    const totalScore = roundScore(baseScore + bonusScore);

    let verdict: Verdict;
    if (totalScore >= passingScore) {
      verdict = '합격';
    } else if (totalScore >= roundScore(baseScore - 10) && totalScore < baseScore) {
      verdict = '보충 시험';
    } else {
      verdict = '불합격';
    }

    const shortfall = verdict !== '합격' ? roundScore(passingScore - totalScore) : null;

    setErrorMessage(null);
    setResult({
      baseScore,
      bonusScore,
      passingScore,
      totalScore,
      verdict,
      shortfall,
    });
  };

  const progressPercentage = result
    ? result.passingScore > 0
      ? Math.min(100, Math.max(0, (result.totalScore / result.passingScore) * 100))
      : 100
    : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* 맨 위 제목 줄: 앱 제목(유형) + 오른쪽 끝 제작자 표기 */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap truncate">
            합격 점수 계산기 (A형)
          </h1>
          <span className="text-sm font-medium text-slate-600 whitespace-nowrap shrink-0">
            제작자: 위원빈
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 왼쪽: 점수 입력 영역 */}
          <section
            aria-label="점수 입력"
            className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
          >
            <div className="mb-6">
              <h2 className="text-base font-semibold text-slate-900">점수 입력</h2>
              <p className="mt-1 text-sm text-slate-500">
                0 이상의 숫자를 입력한 뒤 계산하기 버튼을 누르세요.
              </p>
            </div>

            <form onSubmit={handleCalculate} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="base-score"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  기본 점수
                </label>
                <input
                  id="base-score"
                  type="number"
                  inputMode="decimal"
                  step="any"
                  value={baseInput}
                  onChange={(e) => setBaseInput(e.target.value)}
                  placeholder="예: 75"
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="bonus-score"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  가산점
                </label>
                <input
                  id="bonus-score"
                  type="number"
                  inputMode="decimal"
                  step="any"
                  value={bonusInput}
                  onChange={(e) => setBonusInput(e.target.value)}
                  placeholder="예: 10"
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="passing-score"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  합격 기준 점수
                </label>
                <input
                  id="passing-score"
                  type="number"
                  inputMode="decimal"
                  step="any"
                  value={passingInput}
                  onChange={(e) => setPassingInput(e.target.value)}
                  placeholder="예: 80"
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900 cursor-pointer"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>계산하기</span>
              </button>
            </form>
          </section>

          {/* 오른쪽: 계산 결과 및 판정 기준 */}
          <section
            aria-label="계산 결과"
            className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
          >
            <h2 className="text-base font-semibold text-slate-900 mb-6">계산 결과</h2>

            {errorMessage && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-5 py-4 flex items-start gap-3 text-red-800"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold">{errorMessage}</p>
                  <p className="text-xs text-red-700 mt-1">
                    빈칸이 있거나 음수가 입력된 항목이 있습니다. 0 이상의 값을 입력해 주세요.
                  </p>
                </div>
              </div>
            )}

            {!errorMessage && !result && (
              <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-6 py-10 text-center">
                <p className="text-sm font-medium text-slate-700">
                  아직 계산된 결과가 없습니다.
                </p>
                <p className="text-xs text-slate-500 mt-1.5">
                  왼쪽 입력칸에 점수를 입력하고 &lsquo;계산하기&rsquo; 버튼을 눌러 주세요.
                </p>
              </div>
            )}

            {!errorMessage && result && (
              <div className="space-y-6">
                {/* 총점 및 판정 핵심 표시 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-5">
                    <span className="block text-xs font-medium text-slate-500">총점</span>
                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                        {formatScore(result.totalScore)}
                      </span>
                      <span className="text-sm font-medium text-slate-600">점</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-500 tabular-nums">
                      기본 {formatScore(result.baseScore)}점 + 가산점 {formatScore(result.bonusScore)}점
                    </p>
                  </div>

                  <div
                    className={`rounded-lg border p-5 ${
                      result.verdict === '합격'
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                        : result.verdict === '보충 시험'
                          ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                          : 'bg-red-50/70 border-red-200 text-red-950'
                    }`}
                  >
                    <span className="block text-xs font-medium opacity-80">판정</span>
                    <div className="mt-2 flex items-center gap-2">
                      {result.verdict === '합격' && (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" aria-hidden="true" />
                      )}
                      {result.verdict === '보충 시험' && (
                        <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" aria-hidden="true" />
                      )}
                      {result.verdict === '불합격' && (
                        <XCircle className="w-6 h-6 text-red-600 shrink-0" aria-hidden="true" />
                      )}
                      <span className="text-2xl font-bold tracking-tight">{result.verdict}</span>
                    </div>

                    {result.verdict !== '합격' && result.shortfall !== null && (
                      <p className="mt-2 text-sm font-semibold tabular-nums">
                        합격까지 {formatScore(result.shortfall)}점 부족
                      </p>
                    )}
                  </div>
                </div>

                {/* 기준 점수 대비 달성률 막대 */}
                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-2 tabular-nums">
                    <span>총점 {formatScore(result.totalScore)}점</span>
                    <span>합격 기준 {formatScore(result.passingScore)}점</span>
                  </div>
                  <svg
                    role="progressbar"
                    aria-label="합격 기준 대비 점수 달성률"
                    aria-valuemin={0}
                    aria-valuemax={result.passingScore > 0 ? result.passingScore : 100}
                    aria-valuenow={result.totalScore}
                    viewBox="0 0 100 3"
                    preserveAspectRatio="none"
                    className="h-2.5 w-full rounded-full bg-slate-100 border border-slate-200 overflow-hidden"
                  >
                    <rect
                      x="0"
                      y="0"
                      width={progressPercentage}
                      height="3"
                      className={
                        result.verdict === '합격'
                          ? 'fill-emerald-600'
                          : result.verdict === '보충 시험'
                            ? 'fill-amber-500'
                            : 'fill-red-600'
                      }
                    />
                  </svg>
                </div>
              </div>
            )}

            {/* 판정 규칙 안내 */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <h3 className="text-xs font-semibold text-slate-500 mb-3">계산 및 판정 규칙</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <dt className="text-slate-500">총점 산출</dt>
                  <dd className="font-medium text-slate-800">기본 점수 + 가산점</dd>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <dt className="text-slate-500">합격 기준</dt>
                  <dd className="font-medium text-emerald-700">총점 ≥ 합격 기준 점수</dd>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <dt className="text-slate-500">보충 시험</dt>
                  <dd className="font-medium text-amber-700">기본 점수 - 10 ≤ 총점 &lt; 기본 점수</dd>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <dt className="text-slate-500">부족분 안내</dt>
                  <dd className="font-medium text-slate-800">미합격 시 부족 점수 표시</dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
