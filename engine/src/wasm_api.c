#include "list.h"
#include <stdlib.h>
#include <string.h>

static LinkedList list;
int sim_init(int kind) { ll_clear(&list); return ll_init(&list, (LLKind)kind); }
int sim_append(const char *stop_id) { return ll_insert_tail(&list, stop_id); }
int sim_insert_at(int position, const char *stop_id) { return position < 0 ? 0 : ll_insert_at(&list, (size_t)position, stop_id); }
int sim_remove(int position) { return position < 0 ? 0 : ll_remove(&list, (size_t)position); }
int sim_find(const char *stop_id) { return ll_find(&list, stop_id); }
int sim_step(int direction) { return ll_move(&list, direction); }
int sim_restore(int position, int lap) { return position < 0 || lap < 0 ? 0 : ll_restore(&list, (size_t)position, (size_t)lap); }
int sim_mark_visited(int position) { return position < 0 ? 0 : ll_mark_visited(&list, (size_t)position); }
const char *sim_snapshot(void) { return ll_snapshot_json(&list); }
int sim_valid(void) { return ll_validate(&list); }
int sim_position(void) { return (int)ll_position(&list); }
int sim_lap(void) { return (int)ll_lap(&list); }
int sim_completed(void) { return ll_completed(&list); }
void sim_free(void) { ll_clear(&list); }
