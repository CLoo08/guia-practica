export function initPaginacion(itemsPerPage) {
    document.addEventListener('DOMContentLoaded', () => {
        const profesorCards = document.querySelectorAll('.profesor-card');
        const prevButton = document.getElementById('prevPage');
        const nextButton = document.getElementById('nextPage');
        const currentPageSpan = document.getElementById('currentPage');
        let currentPage = 1;

        function showPage(page) {
            const start = (page - 1) * itemsPerPage;
            const end = start + itemsPerPage;
            let visibleCount = 0;

            profesorCards.forEach((card, index) => {
                if (!card.classList.contains('filter-hidden')) {
                    if (visibleCount >= start && visibleCount < end) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                    visibleCount++;
                }
            });

            prevButton.disabled = page === 1;
            const actualTotalPages = Math.ceil(visibleCount / itemsPerPage);
            nextButton.disabled = page === actualTotalPages;
            currentPageSpan.textContent = page;
            document.getElementById('totalPages').textContent = actualTotalPages;
        }

        prevButton.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                showPage(currentPage);
            }
        });

        nextButton.addEventListener('click', () => {
            if (currentPage < Math.ceil(profesorCards.length / itemsPerPage)) {
                currentPage++;
                showPage(currentPage);
            }
        });

        const filterSelect = document.getElementById('departamentoFilter');
        filterSelect.addEventListener('change', () => {
            const selectedDept = filterSelect.value;
            let visibleCards = 0;

            profesorCards.forEach(card => {
                const dept = card.dataset.departamento;
                if (selectedDept === '' || dept === selectedDept) {
                    card.classList.remove('filter-hidden');
                    visibleCards++;
                } else {
                    card.classList.add('filter-hidden');
                }
            });

            currentPage = 1;
            showPage(currentPage);
        });

        showPage(1);
    });
}
