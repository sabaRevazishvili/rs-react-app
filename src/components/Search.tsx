import { Component } from 'react';

interface SearchProps {
  onSearch: (query: string) => void;
  initialValue: string;
}

interface SearchState {
  input: string;
}

export default class Search extends Component<SearchProps, SearchState> {
  constructor(props: SearchProps) {
    super(props);
    this.state = { input: props.initialValue || '' };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ input: e.target.value });
  };

  handleClick = () => {
    this.props.onSearch(this.state.input.trim());
  };

  render() {
    return (
      <>
        <div className="w-full max-w-2xl mx-auto p-4">
          <div className="relative flex items-center group">
            <input
              type="text"
              value={this.state.input}
              onChange={this.handleChange}
              placeholder="Search Artist for..."
              className="w-full bg-[#2d3135] text-white pl-12 pr-24 py-3 rounded-full border border-transparent focus:border-gray-500 focus:outline-none transition-all placeholder-gray-500"
            />

            <button
              className="absolute right-2 bg-[#d1d5db] hover:bg-white text-black px-6 py-1.5 rounded-full font-medium transition-colors"
              onClick={this.handleClick}
            >
              Search
            </button>
          </div>
        </div>
      </>
    );
  }
}
