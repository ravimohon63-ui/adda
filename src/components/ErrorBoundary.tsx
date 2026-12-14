import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected error',
    };
  }

  componentDidMount() {
    window.addEventListener('keydown', this.handleKeyDown);
  }

  componentWillUnmount() {
    window.removeEventListener('keydown', this.handleKeyDown);
  }

  handleKeyDown = (e: KeyboardEvent) => {
    if (this.state.hasError && (e.key === 'r' || e.key === 'R')) {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-screen h-screen polka-bg flex items-center justify-center p-8">
          <div className="bg-[#FFE500] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] p-10 max-w-xl text-center">
            <div className="inline-block bg-[#E8212B] text-white font-pixel text-[15px] px-4 py-1 border-[3px] border-[#111111] mb-4">
              CHAI EMERGENCY
            </div>
            <h1 className="font-comic text-[48px] comic-shadow-red mb-4">
              SOMETHING SPILLED!
            </h1>
            <p className="font-bangla font-bold text-[24px] text-[#111111] bg-white border-[3px] border-[#111111] px-4 py-3 mb-6">
              Press R to reload the stall ({this.state.message})
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="flyer-btn bg-[#E8212B] text-white font-pixel text-[15px] font-bold px-8 py-4"
            >
              RELOAD [R]
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
