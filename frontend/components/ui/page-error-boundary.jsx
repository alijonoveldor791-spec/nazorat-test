// Sahifa moduli yuklanmasa yoki render xatosi bo'lsa oq ekran o'rniga qayta ochishni taklif qiladi.
import { Component } from 'react';

export class PageErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.error('Sahifani ochish xatosi:', error);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="page-skeleton" role="alert">
        <h1 className="text-xl font-semibold">Sahifani ochib bo'lmadi</h1>
        <p className="mt-3">Aloqa uzilgan yoki sayt yangilangan bo'lishi mumkin. Sahifani qayta oching.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white"
        >
          Qayta ochish
        </button>
      </section>
    );
  }
}
